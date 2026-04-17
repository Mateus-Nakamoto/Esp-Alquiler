import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { HelperService } from 'src/app/services/helper/helper.service';
import { AddressDto, UserDto } from 'src/app/services/models';
import { PetService, UserService } from 'src/app/services/services';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})

export class ProfileComponent implements OnInit {

  pet: AddressDto = {};
  listaddress: Array<AddressDto> = [];
  errorMessages: Array<string> = [];
  petNome: String; petIdade: String; estado: String;
  firstname: string = this.helperService.firstName;
  lastname: string = this.helperService.lastName;
  username: string = this.helperService.userUsername;
  adId: number;
 
  //CEP
  estados:any = [];
  cidades:any = [];
  idades:any = [];

  constructor(
    private helperService: HelperService,
    private adressService: PetService,
    private router: Router,
    private toast: NgToastService
  ) {}
  

  ngOnInit() {
    this.adressService.findAddressByUserId1({
      'user-id': this.helperService.userId
    }).subscribe({
      next: (data) => {
        this.listaddress = data;
        console.log(data)
        for (let ad of data){
          this.petNome = ad.petNome;
          this.petIdade = ad.petIdade;
          this.estado = ad.estado;
          this.adId = ad.id;
      }
     }
    })
  }


  save() {
    this.errorMessages = [];
    this.pet.userId = this.helperService.userId;
    console.log(this.pet)
    this.adressService.save3({
      body: this.pet
    }).subscribe({
      next: async () => {
        this.toast.success({detail:"Address updated!", duration: 5000});
        this.ngOnInit();
      },
      error: (err) => {
        this.errorMessages = err.error.validationErrors;
      }
    });
  }

  update(id:number | undefined){
    this.router.navigate(['user', 'update-pet', id]);
  }

  async cancel() {
    await this.router.navigate(['user/profile']);
  }
}
