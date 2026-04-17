import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ModalService {

  public getPetId:any;
  showDialog = false;
  showDialogLogado = false;
  confirmarDialog = false;
  public blobPetId: string;
  
}
