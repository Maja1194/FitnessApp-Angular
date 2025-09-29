import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { MessageService } from '../services/message.service';
import { UserService } from '../services/user.service';
import { User } from '../models/user';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { Observable, startWith, map } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-inbox',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    FormsModule,
    CommonModule
  ],
  templateUrl: './inbox.component.html',
  styleUrls: ['./inbox.component.css']
})
export class InboxComponent implements OnInit {
  showMessageForm: boolean = false;
  searchedUsername: string = '';
  selectedUser: User | null = null;
  messages: any[] = [];
  newMessage = { text: '', recipientId: null as number | null };
  currentUser: User | null = null;
  usernameControl = new FormControl('');
  allUsers: User[] = [];
  filteredUsers: Observable<User[]> = new Observable();

  constructor(
    private authService: AuthService,
    private messageService: MessageService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getLoggedUser();

    this.userService.getAllUsers().subscribe(
      (users: User[]) => {
        this.allUsers = users;

        this.filteredUsers = this.usernameControl.valueChanges.pipe(
          startWith(''),
          map((value) => this.filterUsers(value || ''))
        );
      },
      (error) => console.error('Failed to load users:', error)
    );
  }

  private filterUsers(value: string): User[] {
    const filterValue = value.toLowerCase();
  
    return this.allUsers.filter(
      (user) =>
        user.id !== this.currentUser?.id && 
        user.username.toLowerCase().includes(filterValue)
    );
  }
  

  onUserSelected(event: any): void {
    const username = event.option.value;
    this.selectedUser = this.allUsers.find(user => user.username === username) || null;
    
    console.log("All User:", this.allUsers);

    if (this.selectedUser) {
      this.newMessage.recipientId = this.selectedUser.id;
      this.loadMessages();
    } else {
      console.error('User not found in allUsers');
    }
  }

  loadMessages(): void {
    if (this.currentUser && this.selectedUser) {
      this.messageService
        .getMessagesBetweenUsers(this.currentUser.id, this.selectedUser.id)
        .subscribe(
          (messages) => {
            this.messages = messages;
            console.log('TEST', messages);
          },
          (error) => {
            console.error('Failed to load messages:', error);
          }
        );
    } else {
      console.error('Current or selected user is missing');
    }
  }

  sendMessage(): void {
    if (this.currentUser && this.newMessage.text.trim() && this.newMessage.recipientId) {
      const message = {
        text: this.newMessage.text,
        recipientId: this.newMessage.recipientId,
        user: { id: this.currentUser.id },
      };

      this.messageService.sendMessage(message).subscribe(
        (savedMessage) => {
          this.messages.push(savedMessage);
          this.newMessage.text = '';
        },
        (error) => console.error('Failed to send message:', error)
      );
    }
  }
}
