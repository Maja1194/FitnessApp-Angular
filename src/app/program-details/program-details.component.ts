import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ProgramHasAttributeService } from '../services/program-has-attribute.service';

@Component({
  selector: 'app-program-details',
  standalone: true,
  imports: [MatDialogModule,
    MatButtonModule,
    MatCardModule,
    CommonModule],
  templateUrl: './program-details.component.html',
  styleUrl: './program-details.component.css'
})
export class ProgramDetailsComponent {
  program: any;
  attributes: any[] = [];

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, private dialogRef: MatDialogRef<ProgramDetailsComponent>, private programHasAttributeService:  ProgramHasAttributeService
    ) {
    this.program = data.program;
    this.loadAttributes(this.program.idProgram); 
  }

  closeDialog() {
    this.dialogRef.close(); 
  }

  onApply(program: any) {
    console.log('Prijava za program:', program);
    this.dialogRef.close();
  }

  loadAttributes(programId: number): void {
    this.programHasAttributeService.getAttributesByProgramId(programId).subscribe({
      next: (data) => {
        this.attributes = data; 
      },
      error: (err) => {
        console.error('Error fetching attributes:', err);
      }
    });
  }
}

