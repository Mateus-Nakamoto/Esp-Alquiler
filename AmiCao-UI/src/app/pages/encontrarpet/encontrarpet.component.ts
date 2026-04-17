import { Component, OnInit } from '@angular/core';
import { empty, map, switchMap, tap } from 'rxjs';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import ValidateForm from 'src/app/services/CEP/validationform';
import { ModalService } from 'src/app/services/modal.service';
import { PetService } from 'src/app/services/services';
import { ConsultaCepService } from 'src/app/services/CEP/consulta-cep.service';
import { HelperService } from 'src/app/services/helper/helper.service';
import { AzureBlobStorageService } from 'src/app/services/services/azure-blob-storage.service';


@Component({
  selector: 'app-encontrarpet',
  templateUrl: './encontrarpet.component.html',
  styleUrls: ['./encontrarpet.component.scss']
})
export class EncontrarpetComponent implements OnInit {

  public pets:any = [];
  isAdmin = false;
  role = "";
  fullName = "0";
  public procurarCidade:string = "";
  public procurarEstado:string = "";
  public procurarIdade:string = "";
  public estados:any = [];
  public cidades:any = [];
  public idades:any = [];
  public listar!: FormGroup;
  public Cidade:string = "";
  public Estado:string = "";
  public encontrarPets: string = "Z";
  public numberOfPets: number;
  public CidadeOuEstado: string = "";
  public NomearLocal: string = "";
  public urlPet: string;
  petId: any;
  idComplete: any;
  isLogged:string;
  sas = "?sv=2022-11-02&ss=bfqt&srt=sco&sp=rwdlacupiytfx&se=2028-04-26T00:34:51Z&st=2023-11-27T16:34:51Z&spr=https&sig=mAMQPvDTUvT%2BKIWSUUIpF9B6bzBDjVfBUH8H7G3jzKs%3D";

  constructor( private fb : FormBuilder,
    private helpservice: HelperService,
    private api : ConsultaCepService,
    private router: Router,
    public generalService: ModalService,
    private petservice: PetService,
    public blobService: AzureBlobStorageService,
    ) { }

  ngOnInit() {

    this.helpservice.loginChecker()
    this.isLogged = this.helpservice.isLoggedIn;

    if (this.isLogged === "true"){
      this.fullName = this.helpservice.userFullname;
      this.role = "user";
    }
    else{
      this.role = ""
    }

    this.listar = this.fb.group({
      estado: ['',],
      cidade: ['',],
      idade: ['',],
      }),

      this.api.getEstadosBr()
      .subscribe(campo=>{
      this.estados = campo;
      });
      
      this.listar.get('estado').valueChanges
      .pipe(
        tap(estado => console.log(estado)),
        map(estado => this.procurarEstado = estado),
        tap(estado=> console.log(this.procurarEstado)),
        map(estado => this.estados.filter(e => e.sigla === estado)),
        map(estados => estados && estados.length > 0 ? estados[0].id : empty()),
        switchMap((estadoId: number) => this.api.getCidades(estadoId)),
        tap(filtrar => this.filtrarEstado()),
        tap(console.log),
      )
      .subscribe
      (cidades => this.cidades = cidades);
      this.listar.get('cidade').valueChanges
      .pipe(
        tap(cidade => console.log('Nueva ciudad: ', cidade)),
        map(cidade => this.cidades.filter(c => c.nome === cidade)),
        map(cidades => cidades && cidades.length > 0 ? cidades[0].nome : empty()),
        tap(cidades => this.procurarCidade = cidades),
        tap(filtrar => this.meusPets()), 
      )
  }

  logout(){
      localStorage.clear();
      this.router.navigate(['login'])
  }

  aplicaCssErro(campo) {
    return {
      'has-error': this.verificaValidTouched(campo),
      'has-feedback': this.verificaValidTouched(campo)
    };
  }

  verificaValidTouched(campo) {
    return !campo.valid && campo.touched;
  }

  onSubmit() {
    if (this.listar.valid) {
        console.log(this.listar.value);
        let signUpObj = {
          ...this.listar.value,
      }
      this.petservice.findAll3()
      .subscribe({
        next:(res=>{
          console.log(res);
          this.listar.reset();
          this.router.navigate(['user/dashboard']);
          alert(res);
        }),
        error:(err=>{
          alert(err?.error.message);
        })
      })
    } else {
      ValidateForm.validateAllFormFields(this.listar); //{7}
    }
  }

  selecionarAcao(acao: 'alugar' | 'comprar') {
    this.listar.get('acao')?.setValue(acao);
    console.log('Ação selecionada:', acao);
  }

  meusPets(){
    if (this.procurarCidade.length >> 0) {
        this.NomearLocal = this.procurarCidade;
        this.CidadeOuEstado = " en la ciudad de ";
        this.petservice.findAll3().subscribe((campo) => {
        console.log(this.Cidade);
        this.pets = campo.filter((pets) => pets.cidade == this.procurarCidade)
        this.numberOfPets = this.pets.length;
        console.log(this.numberOfPets);
    if(this.pets.length == 0){
        this.encontrarPets = "N";
        console.log(this.encontrarPets);
    }else{
        this.encontrarPets = "S";
        console.log('encontrado');
    }
     for (let p of this.pets){
          const array = []
          this.petId = p.id;
          this.idComplete = ("pet." + this.petId + ".1");
          this.blobService.downloadImage(this.sas, this.idComplete, blob => {
              let url = window.URL.createObjectURL(blob);
              console.log(+url)
              this.urlPet = url;
              var reader = new FileReader();
              reader.readAsDataURL(blob);
              reader.onloadend = function () {
              array.push(reader.result as string)
            }
              campo.filter((pets) => p.petLinkUrl = this.urlPet);
              console.log(p.petLinkUrl)
      })
    }
  })
  }
  
}

filtrarEstado(){
      this.CidadeOuEstado = " la provincia de "
      this.NomearLocal = this.procurarEstado;
    if (this.procurarEstado != "") {
      this.petservice.findAll3().subscribe((campo) => {
        this.pets = campo.filter((pets) => pets.estado == this.procurarEstado);
        this.numberOfPets = this.pets.length;
        console.log(this.numberOfPets);
    if(this.pets.length == 0){
          this.encontrarPets = "N";
          console.log(this.encontrarPets);
    }else{
          this.encontrarPets = "S";
    }
    const array = []
    for (let p of this.pets){
      this.petId = p.id;
      this.idComplete = ("pet." + this.petId + ".1");
      this.blobService.downloadImage(this.sas, this.idComplete, blob => {
          let url = window.URL.createObjectURL(blob);
          this.urlPet = url;
          var reader = new FileReader();
          reader.readAsDataURL(blob);
          reader.onloadend = function () {
          array.push(reader.result as string)
        }
          campo.filter((pets) => p.petLinkUrl = this.urlPet);
      })
    }
    });
    }
}


infoPet(){
  console.log(this.pets.petNome);
}

limparFiltros()
{
    this.listar.reset();
    this.procurarEstado = "";
    this.procurarCidade = "";
};

}
