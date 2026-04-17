import { Component, OnInit } from '@angular/core';
import { PetService } from '../../services';
import { ModalService } from '../../modal.service';
import { AzureBlobStorageService } from '../../services/azure-blob-storage.service';

@Component({
  selector: 'app-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.scss']
})
export class DialogComponent implements OnInit {

  public pets: any[];
  public petId: any[];
  criarUrl: string = "";
  urlPet:string;
  urlPet2:string;
  urlPet3:string;
  imageId:string;
  fotoId:string;

  constructor(
    public generalService: ModalService,
    public petservice: PetService,
    private blobService: AzureBlobStorageService,
    ) { }

    sas = "?sv=2022-11-02&ss=bfqt&srt=sco&sp=rwdlacupiytfx&se=2028-04-26T00:34:51Z&st=2023-11-27T16:34:51Z&spr=https&sig=mAMQPvDTUvT%2BKIWSUUIpF9B6bzBDjVfBUH8H7G3jzKs%3D";


  ngOnInit(): void {
    this.petservice.findAll3().subscribe((data) => {
      this.pets = data.filter((pets) => pets.id == this.generalService.getPetId);
      this.fotoId = this.generalService.getPetId;
      this.blobService.setFotoId(this.generalService.getPetId);
      this.downloadImage(this.blobService.fotoIdFormado);
      this.downloadImage2(this.blobService.fotoIdFormado2);
      this.downloadImage3(this.blobService.fotoIdFormado3);
    });
  }

  public downloadImage (name: string) {
    this.blobService.downloadImage(this.sas, name, blob => {
      let url = window.URL.createObjectURL(blob);
      this.urlPet = url;
    })
  }

  public downloadImage2(name: string) {
    this.blobService.downloadImage(this.sas, name, blob => {
      let url = window.URL.createObjectURL(blob);
      this.urlPet2 = url;
    })
  }

  public downloadImage3(name: string) {
    this.blobService.downloadImage(this.sas, name, blob => {
      let url = window.URL.createObjectURL(blob);
      this.urlPet3 = url;
    })
  }

  public reloadPag() {
    setTimeout(() => location.reload(), 10);
  }
}
