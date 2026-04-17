import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { EncontrarpetComponent } from 'src/app/pages/encontrarpet/encontrarpet.component';


@Injectable({
  providedIn: 'root'
})
export class HelperService {

  private jwtHelper: JwtHelperService = new JwtHelperService();
  private decodedToken: any;
  fullName;
  isLoggedIn:any;

  constructor() {
    this.decodedToken = this.jwtHelper.decodeToken(localStorage.getItem('token') as string);
  }

  get userId(): number {
    return this.decodedToken.userId;
  }

  get userFullname(): string {
    return this.decodedToken.fullName;
  }

  get firstName(): string {
    return this.decodedToken.firstName;
  }

  get lastName(): string {
    return this.decodedToken.lastName;
  }

  get userUsername(): string {
    return this.decodedToken.userUsername;
  }

  get accountId(): number {
    return this.decodedToken.accountId;
  }

  loginChecker(){
    if(this.decodedToken === null)
    {
      this.isLoggedIn = "false";
    }
    else{
      this.isLoggedIn = "true"
  }
    return this.isLoggedIn;
  }
}
