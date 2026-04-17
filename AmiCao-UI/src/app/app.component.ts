import { Component, Injectable } from '@angular/core';
import { ModalService } from './services/modal.service';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  constructor(public generalService: ModalService){
  }

  title = 'amicao-ui';
  isUserConnected = false;
}
