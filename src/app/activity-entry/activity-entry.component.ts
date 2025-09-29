import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivityService } from '../services/activity.service';

@Component({
  selector: 'app-activity-entry',
  standalone: true,
  imports: [
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatDialogModule,
    FormsModule
  ],
  templateUrl: './activity-entry.component.html',
  styleUrl: './activity-entry.component.css'
})
export class ActivityEntryComponent {

  activity = {
    exerciseType: '',
    duration: 0,
    intensity: '',
    result: '',
    weight: 0,
  };

  constructor(
    private activityService: ActivityService,
    private dialogRef: MatDialogRef<ActivityEntryComponent>
  ) {}

  saveActivity(): void {
    const currentDate = new Date().toISOString().slice(0, 10);

    const activityData = {
      exercise: this.activity.exerciseType,
      duration: this.activity.duration,
      intensity: this.activity.intensity,
      result: this.activity.result,
      weight: this.activity.weight,
      date: currentDate,
      user: { id: this.getCurrentUserId() }
    };

    this.activityService.saveActivity(activityData).subscribe({
      next: (response) => {
        console.log('Activity saved successfully', response);
        this.dialogRef.close();
      },
      error: (err) => {
        console.error('Error saving activity', err);
      }
    });
  }

  getCurrentUserId(): number {
    return 3; 
  }

  closeDialog(): void {
    this.dialogRef.close();
  }
}
