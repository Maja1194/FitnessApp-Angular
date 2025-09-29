import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Category } from '../models/category';
import { User } from '../models/user';
import { CategoryService } from '../services/category.service';

@Component({
  selector: 'app-subscription',
  standalone: true,
  imports: [
    CommonModule,
    MatListModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatOptionModule
  ],
  templateUrl: './subscription.component.html',
  styleUrls: ['./subscription.component.css']
})
export class SubscriptionComponent implements OnInit {
  subscriptionForm!: FormGroup;
  categories: Category[] = []; 
  activeUser: User | null = null;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.subscriptionForm = this.fb.group({
      selectedCategories: [[], Validators.required], 
    });
  
    this.loadCategories();
  
    if (typeof window.localStorage !== 'undefined') {
    const userData = window.localStorage.getItem('user');

    if (userData) {
      this.activeUser = JSON.parse(userData);
      const userId = this.activeUser?.id;
  
      if (userId !== undefined) {
        this.loadSelectedCategories(userId);
      }
    }
  }
  }
  
  private loadSelectedCategories(userId: number): void {
    this.categoryService.getSelectedCategoriesByUser(userId).subscribe({
      next: (selectedCategoryIds: number[] | number) => {
        console.log('Raw data from API:', selectedCategoryIds); 
        let categoriesArray = [];
        
        if (typeof selectedCategoryIds === 'string') {
          try {
            categoriesArray = JSON.parse(selectedCategoryIds);
          } catch (error) {
            console.error('Error parsing categories:', error);
          }
        } else {
          categoriesArray = Array.isArray(selectedCategoryIds) 
            ? selectedCategoryIds 
            : [selectedCategoryIds]; 
        }
  
        console.log('Transformed categories array:', categoriesArray); 
        this.subscriptionForm.patchValue({ selectedCategories: categoriesArray });
      },
      error: (err) => {
        this.snackBar.open('Failed to load user subscriptions!', 'Close', {
          duration: 3000,
        });
        console.error('Error loading selected categories:', err);
      },
    });
  }
  
  private loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories; 
      },
      error: (err) => {
        this.snackBar.open('Failed to load categories!', 'Close', {
          duration: 3000,
        });
        console.error('Error loading categories:', err);
      }
    });
  }

  subscribeToCategories(): void {
    const selectedCategories = this.subscriptionForm.value.selectedCategories;
    const userData = window.localStorage.getItem('user');
    
    if (typeof window.localStorage !== 'undefined') {
    if (userData) {
      this.activeUser = JSON.parse(userData);
      const userId = this.activeUser?.id;
  
      if (userId !== undefined) {
        console.log('TEST:', selectedCategories);
        this.categoryService.subscribeToCategories(userId, selectedCategories).subscribe({
          next: () => {
            alert('Subscription successful!');
          },
          error: (err) => {
            console.error('Subscription failed:', err);
            alert('Failed to subscribe. Please try again.');
          },
        });
      } else {
        console.error('User ID is undefined.');
        alert('User ID is missing. Please log in again.');
      }
    } }else {
      console.error('No user data found in localStorage.');
      alert('User is not logged in. Please log in first.');
    }
  }
  
}
