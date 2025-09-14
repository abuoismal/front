import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  loginForm!: FormGroup;
  ngOnInit(): void {
    this.CreateForm();
  }

  CreateForm() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['user']
    });
  }
  login() {
    this.loginService.login(this.loginForm.value).subscribe(
      (res: any) => {
        this.router.navigate(['/tasks']);
        localStorage.setItem('token', res.token);
        this.toastr.success('Successfully logged in', 'Welcome');
      },
      (err: any) => {
        if (err.error && err.error.message) {
          this.toastr.error(err.error.message, 'message');
        } else {
          this.toastr.error('ERROR WITH LOGIN');
        }
      }
    );
  }
}



