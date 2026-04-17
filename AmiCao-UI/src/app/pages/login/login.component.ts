import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../services/services/authentication.service';
import { AuthenticationRequest } from '../../services/models/authentication-request';
import { JwtHelperService } from '@auth0/angular-jwt';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  authRequest: AuthenticationRequest = {};
  errorMessages: Array<string> = [];

  constructor(
    private router: Router,
    private authService: AuthenticationService,
    private toast: NgToastService,
  ) {
  }

  ngOnInit(): void {
  }

  login() {
    this.errorMessages = [];
    this.authService.authenticate({
      body: this.authRequest
    }).subscribe({
      next: async (data) => {
        localStorage.setItem('token', data.token as string);
        const helper = new JwtHelperService();
        if (data.token) {
          const decodedToken = helper.decodeToken(data.token);
          console.log(data.token);
          if (decodedToken.authorities && decodedToken.authorities[0].authority === 'ROLE_ADMIN') {
            this.toast.success({detail:"Admin Login Success!", duration: 5000});
            await this.router.navigate(['admin/dashboard']);
          } else {
            this.toast.success({detail:"User Login Success!", duration: 5000});
            await this.router.navigate(['user/dashboard']);
          }
        } else {
          this.toast.error({detail:"Login failed", duration: 5000});
        }
      },
      error: (err) => {
        console.log(err);
        this.errorMessages.push(err.error.errorMessage);
      }
    });
  }

  async register() {
    await this.router.navigate(['register']);
  }
}
