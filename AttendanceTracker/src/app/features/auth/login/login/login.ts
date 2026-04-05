import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      userName: ['', [Validators.required]],
      passwordHash: ['', [Validators.required, Validators.minLength(4)]]
    });
  }

  onSubmit() {
    console.log(this.loginForm.value);
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please enter valid username and password';
      return;
    }

    this.authService.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        this.authService.saveToken(res.token);
          console.log(res);
        localStorage.setItem("token", res?.token || '');
    localStorage.setItem("username", res?.username || '');
         if (res?.roleID !== undefined && res?.roleID !== null) {
      localStorage.setItem("roleID", res.roleID.toString());
    }
        localStorage.setItem('email',res.email || '');

        this.router.navigate(['/dashboard']);
      },
      error: (e) => {
        this.errorMessage = 'Invalid username or password';
         console.log(e);
      }
    });
  }
}