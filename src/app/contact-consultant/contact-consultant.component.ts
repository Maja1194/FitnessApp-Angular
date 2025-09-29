import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../services/auth.service';
import { MessageService } from '../services/message.service';

@Component({
  selector: 'app-contact-consultant',
  standalone: true,
  imports: [MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule],
  templateUrl: './contact-consultant.component.html',
  styleUrl: './contact-consultant.component.css'
})
export class ContactConsultantComponent {

  messageForm!: FormGroup;
  userId!: number; 
  consultantId: number = 2; 

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private snackBar: MatSnackBar,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.messageForm = this.fb.group({
      messageContent: ['', [Validators.required, Validators.maxLength(500)]],
    });
  
    const user = this.authService.getLoggedUser();
    if (user) {
      this.userId = user.id;
    } else {
      this.snackBar.open('You need to log in to send a message.', undefined, { duration: 3000 });
    }
  }
  

  sendMessage(): void {
    if (this.messageForm.valid) {
      const message = {
        userId: this.userId, 
        text: this.messageForm.value.messageContent, 
      };

      this.messageService.sendMessageToCounselor(message).subscribe({
        next: () => {
          this.snackBar.open('Message sent successfully!', undefined, { duration: 3000 });
          this.messageForm.reset();
        },
        error: () => {
          this.snackBar.open('An error occurred while sending the message.', undefined, { duration: 3000 });
        },
      });
    }
  }
}
