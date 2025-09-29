import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { SignUpService } from '../services/sign-up.service';

@Component({
  selector: 'app-acitivate-account',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './acitivate-account.component.html',
  styleUrl: './acitivate-account.component.css'
})
export class AcitivateAccountComponent implements OnInit{
  message: string = '';
  isActivated: boolean = false;
  token: string | null = null;
  loading: boolean = false; 

  constructor(
    private route: ActivatedRoute,
    private signUpService: SignUpService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.token = params['token'];
      if (!this.token) {
        this.setMessage("Invalid or missing token.");
      }
    });
  }

  onActivate(): void {
    if (this.token) {
      this.loading = true; 
      this.signUpService.activateAccount(this.token).subscribe({
        next: () => {
          this.loading = false;
          this.handleActivationSuccess();
        },
        error: () => {
          this.loading = false;
          this.handleActivationError();
        }
      });
    } else {
      this.setMessage("Invalid or missing token.");
    }
  }

  private setMessage(message: string): void {
    this.message = message;
  }

  private handleActivationSuccess(): void {
    this.setMessage("Account successfully activated. Redirecting...");
    this.isActivated = true;
    setTimeout(() => this.router.navigate(['/login']), 4000);
  }

  private handleActivationError(): void {
    this.setMessage("Invalid or expired token. Try registering again.");
    this.isActivated = false;
  }
}
