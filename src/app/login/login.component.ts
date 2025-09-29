import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field'; 
import { MatInputModule } from '@angular/material/input';         
import { MatIconModule } from '@angular/material/icon';            
import { MatButtonModule } from '@angular/material/button';
import { LoginRequest } from '../models/login-request';
import { LoginService } from '../services/login.service';
import { LoginResponse } from '../models/login-response';
import { User } from '../models/user';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule, 
    MatInputModule,     
    MatIconModule,
    MatButtonModule,
    RouterModule,
    MatSnackBarModule 
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  isPasswordHidden = true;
  isLoading = false;

  constructor(private fb: FormBuilder, private router: Router, private loginService: LoginService, private snackBar: MatSnackBar) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', Validators.required]
    });
  }

  togglePasswordVisibility() {
    this.isPasswordHidden = !this.isPasswordHidden;
  }

  onLogin() {
    if (this.loginForm.valid) {
      const credentials: LoginRequest = {
          username: this.loginForm.get('username')?.value,
          password: this.loginForm.get('password')?.value,
      };

      this.isLoading = true;

      this.loginService.authenticate(credentials).subscribe({
        next: (loginResponse: LoginResponse) => {
            this.isLoading = false;

            if (typeof window.localStorage !== 'undefined') {
            window.localStorage.setItem('authToken', loginResponse.token);
            }

            const activeUser: User = new User(
              loginResponse.idUser,
              loginResponse.name,
              loginResponse.surname,
              loginResponse.username,
              loginResponse.email,
              loginResponse.city,
              loginResponse.avatar,
              loginResponse.status
          );

          if (typeof window.localStorage !== 'undefined') {
          window.localStorage.setItem('user', JSON.stringify(activeUser));
          }

          this.snackBar.open('Welcome back!', 'Close', { duration: 3000 });

          this.router.navigate(['/home']).then(() => {
          });

          error: (err: { status: any; }) => {
            this.isLoading = false;

            switch (err.status) {
                case 401:
                    this.snackBar.open('Incorrect username or password.', 'Close', { duration: 3000 });
                    break;
                case 403:
                    this.snackBar.open('Account inactive. Please verify your email.', 'Close', { duration: 5000 });
                    break;
                case 500:
                    this.snackBar.open('Server issue. Try again later.', 'Close', { duration: 3000 });
                    break;
                default:
                    this.snackBar.open('Unexpected error occurred.', 'Close', { duration: 3000 });
            } }
        }

          });
    
  }
}
}
