import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterModule } from '@angular/router';
import { PasswordRequest } from '../models/password-request';
import { User } from '../models/user';
import { UserUpdateRequest } from '../models/user-update-request';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-update-profil',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule, 
    MatInputModule,     
    MatIconModule,
    MatButtonModule,
    RouterModule
  ],
  templateUrl: './update-profil.component.html',
  styleUrl: './update-profil.component.css'
})
export class UpdateProfilComponent {

  avatarUrl: string  = 'assets/welcome1.jpg';
  showPasswordFields = false;
  activeUser: User | null = null;
  editProfileForm: FormGroup;
  passwordForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private authService: AuthService,private formBuilder: FormBuilder,
    private snackBar: MatSnackBar, private userService: UserService) {
    
    this.editProfileForm = this.fb.group({
      name: ['', Validators.required],
      surname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      city: ['', Validators.required],
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', Validators.required],
      confirmNewPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit() {
    const userData = window.localStorage.getItem('user');
    if (userData) {
      this.activeUser = JSON.parse(userData);
      
      this.editProfileForm.patchValue({
        name: this.activeUser?.name ?? '',
        surname: this.activeUser?.surname ?? '',
        email: this.activeUser?.email ?? '',
        city: this.activeUser?.city ?? ''
      });

      this.avatarUrl = this.activeUser?.avatar ?? this.avatarUrl;
    }
}

  togglePasswordFields() {
    this.showPasswordFields = !this.showPasswordFields;
  }

  passwordMatchValidator(form: FormGroup) {
    return form.get('newPassword')?.value === form.get('confirmNewPassword')?.value
      ? null
      : { mismatch: true };
  }

  onAvatarSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.avatarUrl = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  updateProfile() {
    if(this.showPasswordFields){
      
      if(this.passwordForm.valid && !this.passwordForm.hasError('mismatch')) {

        let passRequest: PasswordRequest = {
          currentPass: this.passwordForm.get('currentPassword')?.value,
          newPass: this.passwordForm.get('newPassword')?.value
        }
        
        const username = this.activeUser?.username ?? '';
        this.userService.updatePassword(passRequest, username).subscribe({
          next: (response: any) => {
            this.snackBar.open(response, 'Close', {
              duration: 3000, 
            });
        },
        error: (error: any) => {
            this.snackBar.open(error.error, 'Close', {
              duration: 3000,
            });
        }
      });
      }
    }
    if (this.editProfileForm.valid && !this.showPasswordFields) {
     
      let userUpdateRequest: UserUpdateRequest = {
        name: this.editProfileForm.get('name')?.value,
        surname: this.editProfileForm.get('surname')?.value,
        city: this.editProfileForm.get('city')?.value,
        avatar: this.avatarUrl,
        email: this.editProfileForm.get('email')?.value,
      }

      const username = this.activeUser?.username ?? '';
      this.userService.updateUser(userUpdateRequest, username).subscribe({
        next: (data) => {
          window.localStorage.setItem('user', JSON.stringify(data));
        },
        error: () =>
          this.snackBar.open('An error occured!', undefined, { duration: 2000 }),
        complete: () => {
          this.snackBar.open('Account updated sucessfully!.', undefined, {
            duration: 4000,
          });
        },
      });
    }
   
  }
}
