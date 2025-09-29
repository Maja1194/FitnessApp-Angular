import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field'; 
import { MatInputModule } from '@angular/material/input';          
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button'; 
import { SignUpRequest } from '../models/sign-up-request';
import { SignUpService } from '../services/sign-up.service';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';


@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule, 
    MatInputModule,     
    MatIconModule,
    MatButtonModule,
    RouterModule
  ],
  
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  
    signUpForm: FormGroup;
    isPasswordHidden = true;
    avatarUrl: string | ArrayBuffer | null = 'assets/welcome1.jpg';
  
    constructor(private fb: FormBuilder, private signUpService: SignUpService, private router: Router) {
      this.signUpForm = this.fb.group({
        name: ['', Validators.required],
        surname: ['', Validators.required],
        username: ['', Validators.required],
        password: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        city: ['', Validators.required], 
        avatar: ''
      });
    }
  
    togglePasswordVisibility() {
      this.isPasswordHidden = !this.isPasswordHidden;
    }
  
    selectAvatar(event: Event) {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onload = () => {
              this.avatarUrl = reader.result;
              this.signUpForm.patchValue({ avatar: this.avatarUrl });
          };
          reader.readAsDataURL(file);
      }
  }

  onSignUp() {
    if (this.signUpForm.valid) {
      const formValues = this.signUpForm.value;
  
      const signUpData: SignUpRequest = {
        name: this.signUpForm.get('name')?.value,
        surname: this.signUpForm.get('surname')?.value,
        username: this.signUpForm.get('username')?.value,
        password: this.signUpForm.get('password')?.value,
        email: this.signUpForm.get('email')?.value,
        city: this.signUpForm.get('city')?.value,
        avatar: typeof this.avatarUrl === 'string' ? this.avatarUrl : '' 
      };
  
      this.signUpService.signUp(signUpData).subscribe({
        next: (response) => {
          console.log('Registration successful:', response);
          this.router.navigate(['/login']); 
        },
        error: (error) => {
          console.error('Registration failed:', error);
        }
      });
    }
  }
  
  }

