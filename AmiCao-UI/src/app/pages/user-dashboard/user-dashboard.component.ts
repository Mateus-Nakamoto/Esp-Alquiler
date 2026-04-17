import {Component, OnInit} from '@angular/core';
import { HelperService } from 'src/app/services/helper/helper.service';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { PetService, AuthenticationService } from 'src/app/services/services';
import { AzureBlobStorageService } from 'src/app/services/services/azure-blob-storage.service';
import { ConsultaCepService } from 'src/app/services/CEP/consulta-cep.service';
import { AppComponent } from 'src/app/app.component';
import { Subject } from 'rxjs';
import { ModalService } from 'src/app/services/modal.service';



@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit{
  public pets:any = [];
  list: ConsultaCepService[] = [];
  destroy$: Subject<boolean> = new Subject<boolean>();
  urlPet: string;

  picturesAccount = "mateusnakamoto";
  picturesContainer = "fotospets";

  constructor(
    private petservice : PetService,
    private helpservice: HelperService,
    private router: Router,
    public generalService: ModalService,
    public blobService: AzureBlobStorageService,
    ) {}

    sas = "?sv=2022-11-02&ss=bfqt&srt=sco&sp=rwdlacupiytfx&se=2028-04-26T00:34:51Z&st=2023-11-27T16:34:51Z&spr=https&sig=mAMQPvDTUvT%2BKIWSUUIpF9B6bzBDjVfBUH8H7G3jzKs%3D";
    petId: any;
    idComplete: any;


  ngOnInit() {

    this.meusPets();
   }

    signOut(){
    localStorage.clear();
    this.router.navigate(['login'])
  }  

    meusPets(){
  this.petservice.findAll3().subscribe((data) => {
      const NameId = this.helpservice.userId;
      const array = []
      this.pets = data.filter((pets) => pets.userId == NameId);

    for (let p of this.pets){
      this.petId = p.id;
      const idComplete = ("pet." + this.petId + '.1');
      const idComplete2 = ("pet." + this.petId + '.2');
      const idComplete3 = ("pet." + this.petId + '.3');

          this.blobService.downloadImage(this.sas, idComplete, blob => {
          let url = window.URL.createObjectURL(blob);
          this.urlPet = url;
          var reader = new FileReader();
          reader.readAsDataURL(blob);
          reader.onloadend = function () {
          array.push(reader.result as string)
        }
          data.filter((pets) => p.petLinkUrl = this.urlPet);
      })
    }
  });
}

// private reloadImages() {
//   this.blobService.listImages(this.sas).then(list => {
//     this.picturesList = list
//     const array = []
//     this.picturesDownloaded = array
    
//     for (let name of this.picturesList) {
//       this.blobService.downloadImage(this.sas, name, blob => {
//         var reader = new FileReader();
//         reader.readAsDataURL(blob);
//         reader.onloadend = function () {
//         array.push(reader.result as string)
//         }
//       })
//     }
//   })
// }

public downloadImage (name: string){
    this.blobService.downloadImage(this.sas, name, blob => {
    let url = window.URL.createObjectURL(blob);
    this.urlPet = url;
  })
}

// public setPetId(id){
//     this.petId = id;
//     this.idComplete = "pet." + id;
//     console.log(this.idComplete);
// }

}
