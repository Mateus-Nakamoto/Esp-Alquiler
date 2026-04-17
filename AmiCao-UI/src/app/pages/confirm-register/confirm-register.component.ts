import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { HelperService } from 'src/app/services/helper/helper.service';
import { UserDto } from 'src/app/services/models';
import { AuthenticationService, UserService } from 'src/app/services/services';

@Component({
  selector: 'app-confirm-register',
  templateUrl: './confirm-register.component.html',
  styleUrls: ['./confirm-register.component.scss']
})
export class ConfirmRegisterComponent implements OnInit {

  errorMessages: Array<string> = [];
  
  signUpForm!: FormGroup;

  constructor(
    private router: Router,
    private authService: AuthenticationService,
    private helperService: HelperService,
    private userService: UserService,
    private fb : FormBuilder,
  ) { }

  ngOnInit(): void {
    this.signUpForm = this.fb.group({
      userId: [''],

    })
  }
  

  activate() {
    console.log(this.signUpForm.get('userId').value)
    this.userService.validateAccount({
      'user-id': this.signUpForm.get('userId').value
    }).subscribe({
      next: (data) => {
        console.log(data)
      }
    })
  }

  

}
