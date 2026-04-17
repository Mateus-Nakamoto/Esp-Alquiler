import {Component, Input, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { HelperService } from 'src/app/services/helper/helper.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit{

  @Input() isAdmin = false;
  role = 'user';
  fullName = this.helperService.userFullname;

  constructor(
    private helperService: HelperService,
    private router: Router,
  ) {
  }

  ngOnInit(): void{
    console.log(this.fullName);
    if(this.isAdmin){
      this.role='admin';
    }else{
      this.role = 'user';
    }
  }

  logout(){
    localStorage.clear();
    this.router.navigate(['login'])
  }
}
