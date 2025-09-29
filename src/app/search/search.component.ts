import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { Program } from '../models/program';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [
    MatRadioModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    CommonModule,
  ],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  filteredPrograms: Program[] = [];
  selectedCriterion: string = '';
  nameSearch: string = '';
  priceSearch: number | null = null;
  durationSearch: number | null = null;
  instructorInfoSearch: string = '';
  contactSearch: string = '';
  categorySearch: string = '';
  locationSearch: string = '';  
  levelSearch: string = '';  

  criteria = [
    { value: 'name', label: 'Search by Name', type: 'text', placeholder: 'Enter name...' },
    { value: 'price', label: 'Search by Price', type: 'number', placeholder: 'Enter max price...' },
    { value: 'duration', label: 'Search by Duration', type: 'number', placeholder: 'Enter max duration...' },
    { value: 'instructor', label: 'Search by Instructor Info', type: 'text', placeholder: 'Enter instructor info...' },
    { value: 'contact', label: 'Search by Contact', type: 'text', placeholder: 'Enter contact...' },
    { value: 'category', label: 'Search by Category', type: 'text', placeholder: 'Enter category name...' },
    { value: 'location', label: 'Search by Location', type: 'text', placeholder: 'Enter location...' },  // Novi kriterijum
    { value: 'level', label: 'Search by Level', type: 'text', placeholder: 'Enter level...' }  // Novi kriterijum
  ];

  constructor(
    public dialogRef: MatDialogRef<SearchComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { programs: Program[] }
  ) {}

  ngOnInit(): void {}

  onSearchChange(): void {

    this.filteredPrograms = this.data.programs.filter((program) => {
      return (
        (this.selectedCriterion === 'name' && (!this.nameSearch || program.programName.toLowerCase().includes(this.nameSearch.toLowerCase()))) ||
        (this.selectedCriterion === 'price' && (!this.priceSearch || program.programPrice <= this.priceSearch)) ||
        (this.selectedCriterion === 'duration' && (!this.durationSearch || program.duration <= this.durationSearch)) ||
        (this.selectedCriterion === 'instructor' && (!this.instructorInfoSearch || program.instructorInformation.toLowerCase().includes(this.instructorInfoSearch.toLowerCase()))) ||
        (this.selectedCriterion === 'contact' && (!this.contactSearch || program.phone.toLowerCase().includes(this.contactSearch.toLowerCase()))) ||
        (this.selectedCriterion === 'category' && (!this.categorySearch || program.category.categoryName.toLowerCase().includes(this.categorySearch.toLowerCase()))) ||
        (this.selectedCriterion === 'location' && (!this.locationSearch || program.location.toLowerCase().includes(this.locationSearch.toLowerCase()))) ||  // Novi kriterijum
        (this.selectedCriterion === 'level' && (!this.levelSearch || program.level.toLowerCase().includes(this.levelSearch.toLowerCase())))  // Novi kriterijum
      );
    });
  }

  onSearch(): void {
    this.onSearchChange();
    this.dialogRef.close(this.filteredPrograms);
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
