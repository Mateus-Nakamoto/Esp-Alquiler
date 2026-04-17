import { Component, OnInit } from '@angular/core';
import {Router} from "@angular/router";
import {UserDto} from "../../services/models/user-dto";
import {AuthenticationService} from "../../services/services/authentication.service";

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit{

  userDto: UserDto = {username: "", firstname: "", lastname: "", password: ""};
  errorMessages: Array<string> = [];

  constructor(
    private router: Router,
    private authService: AuthenticationService
  ) {}

  ngOnInit(){

  }

  register(){
    this.errorMessages = [];
    this.authService.register({
      body: this.userDto
    }).subscribe({
      next: async (data) => {
        await this.router.navigate(['/login']);
      },
      error: (err) => {
        this.errorMessages = err.error.validationErrors;
      }
    });
  }

  async login(){
    await this.router.navigate(['/login']);
  }
}
