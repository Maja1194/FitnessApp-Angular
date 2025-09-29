import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Program } from '../models/program';
import { UserHasProgramRequest } from '../models/user-has-program-request';
import { AuthService } from '../services/auth.service';
import { UserHasProgramService } from '../services/user-has-program.service';

@Component({
  selector: 'app-payment-dialog',
  standalone: true,
  imports: [CommonModule, MatRadioModule, MatFormFieldModule, MatInputModule, MatButtonModule, FormsModule, MatDialogModule, MatCardModule],
  templateUrl: './payment-dialog.component.html',
  styleUrl: './payment-dialog.component.css'
})
export class PaymentDialogComponent {

  paymentOption: string = '';
  paymentDetails: { cardNumber?: string; paypalEmail?: string } = {};
  userId: number = 0;
  program: any;

  @Output() paymentCompleted = new EventEmitter<void>();

  constructor(
    public dialogRef: MatDialogRef<PaymentDialogComponent>,
    private authService: AuthService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userProgramService: UserHasProgramService,
    private snackBar: MatSnackBar
  ) {
    this.program = data.program;
    const id = this.authService.getLoggedUser()?.id;
    if (id) { 
      this.userId = id;
    }
  }

  closeDialog(): void {
    this.dialogRef.close();
  }

  confirmPayment(): void {
    if (this.paymentOption === 'creditCard' && !this.paymentDetails.cardNumber) {
      this.snackBar.open('Please provide your card number.', undefined, { duration: 3000 });
      return;
    }
  
    if (this.paymentOption === 'paypalAccount' && !this.paymentDetails.paypalEmail) {
      this.snackBar.open('Please provide your PayPal email.', undefined, { duration: 3000 });
      return;
    }
  
    const userProgramRequest = new UserHasProgramRequest(
      this.program.idProgram,
      this.userId,
      false,
      new Date() 
    );
  
    this.userProgramService.addUserHasProgram(userProgramRequest).subscribe({
      next: () => {
        this.snackBar.open('Payment successful!', undefined, { duration: 4000 });
        this.paymentCompleted.emit(); 
        this.dialogRef.close();
      },
      error: (err) => {
        console.error('Error during payment:', err);
        const errorMessage = err?.error?.message || 'An error occurred during payment.';
        this.snackBar.open(errorMessage, undefined, { duration: 4000 });
      },
    });
  }
  

}
