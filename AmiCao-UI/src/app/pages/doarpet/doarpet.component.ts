import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, NgModel, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { empty} from 'rxjs';
import { map, tap, distinctUntilChanged, switchMap} from 'rxjs/operators';
import { ConsultaCepService } from 'src/app/services/CEP/consulta-cep.service';
import { HelperService } from 'src/app/services/helper/helper.service';
import { AddressDto } from 'src/app/services/models';
import { PetService } from 'src/app/services/services';
import ValidateForm from 'src/app/services/CEP/validationform';


@Component({
  selector: 'app-doarpet',
  templateUrl: './doarpet.component.html',
  styleUrls: ['./doarpet.component.scss']
})
export class DoarPetComponent implements OnInit {

  pet: AddressDto = {};
  errorMessages: Array<string> = [];
  signUpForm!: FormGroup;
    //CEP
    estados:any = [];
    cidades:any = [];
    idades:any = [];
    cep:any;
    status:any[];
    nameid : string = "";

  constructor(
    private petService: PetService,
    private helperService: HelperService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private toast: NgToastService,
    private api: ConsultaCepService,
    private fb : FormBuilder,
  ) { }

  ngOnInit(): void {

    this.signUpForm = this.fb.group({
      userId: [this.helperService.userId],
      petNome:['', Validators.required],
      cidade: ['', Validators.required],
      estado: ['', Validators.required],
      petIdade: ['', Validators.required],
      petContato: ['', Validators.required],
      cep: [null, [Validators.required, ValidateForm.cepValidator]],
      bairro: ['', Validators.required],
      rua: ['', Validators.required],
      numero: ['', Validators.required],
    }),

    this.api.setCidades();

    this.api.getEstadosBr()
        .subscribe(res=>{
        this.estados = res;
    });

    this.api.getIdades()
        .subscribe(res=>{
        this.idades = res;
    });

    this.signUpForm.get('cep').statusChanges
        .pipe(
          distinctUntilChanged(),
          tap(value => console.log('status CEP:', value)),
          switchMap(status =>   status === 'VALID' ?
            this.api.consultaCEP(this.signUpForm.get('cep').value)
            : empty()
      )
    )
        .subscribe(dados => dados ? this.populaDadosForm(dados) : {});

    this.signUpForm.get('estado').valueChanges
        .pipe(
          tap(estado => console.log('Sigla estado: ', estado)),
          map(estado => this.estados.filter(e => e.sigla === estado)),
          map(estados => estados && estados.length > 0 ? estados[0].id : empty()),
          switchMap((estadoId: number) => this.api.getCidades(estadoId)),
          tap(console.log)
    )
        .subscribe(cidades => this.cidades = cidades); 
}


  save() {
    if(this.signUpForm.valid){
        console.log(this.signUpForm.value)
        this.petService.save3({
        body: this.signUpForm.value
      }).subscribe({
            next: async () => {
            this.toast.success({detail:"Address has been successfully updated!", duration: 5000});
            await this.router.navigate(['user/dashboard']);
          },
              error: (err) => {
              this.errorMessages = err.error.validationErrors;
          }
      })
    }else
      {
            ValidateForm.validateAllFormFields(this.signUpForm);
     }
}

  async cancel() {
    await this.router.navigate(['user/dashboard']);
}

  populaDadosForm(dados) {
    // this.formulario.setValue({});
    console.log(dados.places[0].state);
    this.signUpForm.patchValue({
        cidade: dados.places[0]['place'],
        estado: dados.places[0]['state abbreviation'],     
    });
}
}