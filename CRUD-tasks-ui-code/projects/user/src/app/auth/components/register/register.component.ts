
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { createaccount } from '../../constant/dto';
import { ThisReceiver } from '@angular/compiler';
import { LoginService } from '../../services/login.service';
import { group } from '@angular/animations';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  constructor(
    private fb: FormBuilder,
    private servise: LoginService,
    private router: Router,
      private toastr: ToastrService
  ) { }

  registerForm!: FormGroup

  ngOnInit(): void {
    this.CreateForm()
  }

  CreateForm() {
    this.registerForm = this.fb.group({
     email: ['', [Validators.required, Validators.email]],
       username: ['', Validators.required],
      password: ['', Validators.required],
      confirmpassword: ['', Validators.required],

    },{validators:this.checkpassword})
  }

createaccount() {
  const MODEL: createaccount = {
    email: this.registerForm.value['email'],
    role: 'user',
    username: this.registerForm.value['username'],
    password: this.registerForm.value['password'],
  };

  this.servise.createuser(MODEL).subscribe({
  next: (res: any) => {
  if (res.token) {
    localStorage.setItem('token', res.token);
    this.router.navigate(['/tasks']);
    }
      this.toastr.success('Account created successfully', 'Success');
      this.router.navigate(['/tasks']);
    },
    error: (err) => {
      if (err.status === 500) {
        this.toastr.error('Registration failed', 'Email already exists');
      }
      else if (err.error && err.error.message && err.error.message.includes('email')) {
        this.toastr.error('Registration failed', 'Invalid email');
      }
      else {
        this.toastr.error('Registration failed', 'Error');
      }
    }
  });
}

  checkpassword: Validators = (group: AbstractControl): ValidationErrors | null => {
    let password = group.get("password")?.value;
    let confirmpassword = group.get("confirmpassword")?.value;
    return password === confirmpassword ?null :{notSame:true}
  }

}
