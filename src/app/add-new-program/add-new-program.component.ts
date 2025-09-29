import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterModule } from '@angular/router';
import { catchError, EMPTY, forkJoin, map, of, switchMap } from 'rxjs';
import { AddAttributeDialogComponent } from '../add-attribute-dialog/add-attribute-dialog.component';
import { Category } from '../models/category';
import { ProgramHasAttributeRequest } from '../models/program-has-attribute-request';
import { ProgramRequest } from '../models/program-request';
import { AuthService } from '../services/auth.service';
import { CategoryService } from '../services/category.service';
import { ImageService } from '../services/image.service';
import { ProgramHasAttributeService } from '../services/program-has-attribute.service';
import { ProgramService } from '../services/program.service';
import { Image } from '../models/image';

@Component({
  selector: 'app-add-new-program',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatFormFieldModule, 
    MatInputModule,     
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    RouterModule,
    FormsModule],
  templateUrl: './add-new-program.component.html',
  styleUrl: './add-new-program.component.css'
})
export class AddNewProgramComponent {
  location: string = '';
  programForm: FormGroup;
  programId: number = 0;
  categoryName: string = '';
  categoryId: number = 0;
  categories: Category[] = [];
  selectedAttributes: Map<number, string[]> = new Map();
  uploadedImages: Image[] = [];

  difficultyLevels = ['Beginner', 'Intermediate', 'Advanced'];
  locations = ['Online', 'Gym', 'Park'];
  selectedAttribute: any;
  snackBar: any;
  files: File[] = [];
  images: Image[] = [];


  constructor(private fb: FormBuilder, private authService: AuthService, private categoryService: CategoryService,private programService: ProgramService, private dialog: MatDialog, private hasAttributeService: ProgramHasAttributeService, private imageService: ImageService)
  {
    this.programForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(1)]],
      level: ['', Validators.required],
      duration: ['', Validators.required],
      location: ['', Validators.required],
      videoUrl: [''],
      category: ['', Validators.required],
      instructorInfo: ['', Validators.required],
      instructorContact: ['', Validators.required],
      images: [[]]
    });
  }

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe(
      (data) => {
        this.categories = data;
      },
      (error) => {
        console.error('Error loading categories', error);
      }
    );
  }

  onLocationChange(event: any): void {
    this.location = event.value;
  }

  cancel(): void {
    console.log('Program creation canceled.');
  }

  onSubmit(): void {
    const userId = this.authService.getLoggedUser()?.id;
  
    if (!userId) {
      console.error('Korisnik nije prijavljen.');
      return;
    }
    this.uploadImages();
  
    const programRequest: ProgramRequest = {
      programName: this.programForm.value.name,
      description: this.programForm.value.description,
      programPrice: this.programForm.value.price,
      level: this.programForm.value.level,
      duration: this.programForm.value.duration,
      location: this.programForm.value.location,
      instructorInformation: this.programForm.value.instructorInfo,
      phone: this.programForm.value.instructorContact,
      videoUrl: this.programForm.value.videoUrl ? this.programForm.value.videoUrl : '',
      id_category: this.programForm.value.category.id,
      userId: userId,
      pictures: this.images
    };
  
    this.programService.createProgram(programRequest).subscribe(
      (id) => {
        console.log('TEST TEST', id);
        this.programId = id; 
        console.log('vraceno', this.programId,id);
        this.processAttributeValues(); 
        console.log('Program uspešno kreiran, ID:', this.programId);
      },
      (error) => {
        console.error('Greška prilikom kreiranja programa:', error);
        console.error('Detalji greške:', error.error); 
      }
    );
  }
  

  triggerFileInput() {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  }

  onFilesSelected(event: Event) {
    const input = event.target as HTMLInputElement;
  
    if (input?.files) {
      for (const file of Array.from(input.files)) {
        const reader = new FileReader();
  
        reader.onload = (e: any) => {
          const fileBase64 = e.target.result; 
          this.uploadedImages.push(fileBase64);
      
          //this.images.push(new Image(fileBase64, this.programId));
        };
  
        reader.readAsDataURL(file); 
        this.files.push(file); 
      }
    }
  }
  
  
  uploadImages() {
    console.log('Uploading images...');
    this.files.forEach((file: File) => {
      this.imageService.uploadImage(file).subscribe(
        (response: any) => {
          const imgUrl = response.data.link; // 
          console.log('Image uploaded:', imgUrl);
          
          const uploadedImage = new Image(imgUrl, this.programId);
          
          this.images.push(uploadedImage);

          if (this.images.length === this.files.length) {
            this.onSubmit();  
          }
        }
      );
    });
}

  onCancel() : void {
    console.log('Program creation canceled.');
  }

  changeCategory(category: Category): void {
    const dialogRef = this.dialog.open(AddAttributeDialogComponent, {
      width: '500px',
      data: { categoryId: category.id },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        result.forEach((item: { attributeId: number; values: string[] }) => {
          this.selectedAttributes.set(item.attributeId, item.values);
        });
      }
    });
  }

  private processAttributeValues(): void {
    const requests: ProgramHasAttributeRequest[] = [];

    this.selectedAttributes.forEach((values, idAttribute) => {
      console.log("testUSLO", this.selectedAttributes, this.programId);
      for (let v of values) {
        const programHasAttributeRequest = new ProgramHasAttributeRequest(this.programId, idAttribute, v);
        requests.push(programHasAttributeRequest);
      }
    });
    ;
    if (requests.length > 0) {
      forkJoin(
        requests.map(request =>
          this.hasAttributeService.addAttribute(request).pipe(
            catchError(() => {
              return EMPTY;
            })
          )
        )
      ).subscribe();
    } else {
      this.snackBar.open('No attribute values to add!', undefined, { duration: 2000 });
    }
  }
}