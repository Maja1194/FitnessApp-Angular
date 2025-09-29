import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Program } from '../models/program';
import { AttributeService } from '../services/attribute.service';
import { CategoryService } from '../services/category.service';
import { ProgramService } from '../services/program.service';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,       
    MatInputModule,           
    MatSelectModule,          
    MatCheckboxModule,        
    ReactiveFormsModule
  ],
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.css']
})
export class FilterComponent implements OnInit {
  form: FormGroup;
  categories: any[] = []; 
  difficultyLevels: string[] = []; 
  locations: string[] = []; 
  availableAttributes: any[] = []; 
  availableValues: Record<number, string[]> = {}; 
  filteredPrograms: Program[] = []; 
  attributesMap = new Map<number, Map<string, string[]>>(); 

  constructor(
    public dialogRef: MatDialogRef<FilterComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { programs: Program[] },
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private attributeService: AttributeService,
    private programService: ProgramService
  ) {

    this.form = this.fb.group({
      category: [null],
      difficultyLevel: [null],
      location: [null],
      attribute: [null],
      attributeValue: [[]],
      priceOrder: [null], 
      durationOrder: [null], 
    });
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.setupFormListeners();
  }

  loadInitialData(): void {
    this.loadCategories();
    this.difficultyLevels = ['Početni', 'Srednji', 'Napredni'];
    this.locations = ['Teretana', 'Online', 'Park'];
    this.fetchAllAttributes(this.data.programs);
  }

  setupFormListeners(): void {
    this.form.get('category')?.valueChanges.subscribe(() => this.loadAttributes());
    this.form.get('attribute')?.valueChanges.subscribe(() => this.onAttributeChange());
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe(
      (data) => (this.categories = data),
      (error) => console.error('Error loading categories', error)
    );
  }

  loadAttributes(): void {
    const categoryId = this.form.get('category')?.value?.idCategory;
    // if (categoryId) {
    //   this.categoryService.getAttributesByCategoryId(categoryId).subscribe(
    //     (data) => {
    //       this.availableAttributes = data;
    //       this.availableAttributes.forEach((attribute) =>
    //         this.loadValues(attribute.idAttribute)
    //       );
    //     },
    //     (error) => console.error('Error loading attributes', error)
    //   );
    // }
  }

  // Učitavanje vrednosti atributa
  loadValues(attributeId: number): void {
    this.attributeService.getValuesByAttributeId(attributeId).subscribe((values) => {
      this.availableValues[attributeId] = values.map((value) => value.value);
    });
  }

  // Učitavanje svih atributa po programu
  fetchAllAttributes(programs: Program[]): void {
    const attributesMap = new Map<number, Map<string, string[]>>();

    // const requests = programs.map((program) =>
    //   this.loadAttributesForProgram(program.idProgram).pipe(
    //     tap((result) => attributesMap.set(program.idProgram, result))
    //   )
    // );

    // forkJoin(requests).subscribe({
    //   next: () => (this.attributesMap = attributesMap),
    //   error: (err) => console.error('Error fetching attributes', err),
    // });
  }

  onAttributeChange(): void {
    this.form.get('attributeValue')?.setValue([]);
  }

  onFilter(): void {
    const filterValues = this.form.value;
  
  
    this.filteredPrograms = this.data.programs.filter((program) => {
      const matches = this.matchesFilter(program, filterValues);
      return matches;
    });
  
    if (filterValues.priceOrder) {
      this.filteredPrograms.sort((a, b) => {
        return filterValues.priceOrder === 'asc'
          ? a.programPrice - b.programPrice
          : b.programPrice - a.programPrice;
      });
    }
  
    if (filterValues.durationOrder) {
      this.filteredPrograms.sort((a, b) => {
        return filterValues.durationOrder === 'asc'
          ? a.duration - b.duration
          : b.duration - a.duration;
      });
    }
  
    console.log("Final filtered and sorted programs:", this.filteredPrograms);
  
    this.dialogRef.close(this.filteredPrograms);
  }
  

  onCancel(): void {
    this.dialogRef.close();
  }

  matchesFilter(program: Program, filterValues: any): boolean {
    return (
      (!filterValues.category || program.category.categoryName === filterValues.category.name) &&
      (!filterValues.difficultyLevel || program.level === filterValues.difficultyLevel) &&
      (!filterValues.location || program.location === filterValues.location)
    );
  }
}
