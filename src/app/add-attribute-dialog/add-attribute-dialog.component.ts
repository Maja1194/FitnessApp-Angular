import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatOptionModule } from '@angular/material/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterModule } from '@angular/router';
import { AttributeService } from '../services/attribute.service';

@Component({
  selector: 'app-add-attribute-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatOptionModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    RouterModule,
    FormsModule
  ],
  templateUrl: './add-attribute-dialog.component.html',
  styleUrl: './add-attribute-dialog.component.css'
})
export class AddAttributeDialogComponent {
  attributes: any[] = [];
  attributeValuesMap: Map<number, any[]> = new Map();
  selectedAttributes: { [key: number]: string[] } = {};

  constructor(
    private dialogRef: MatDialogRef<AddAttributeDialogComponent>,
    private attributeService: AttributeService,
    @Inject(MAT_DIALOG_DATA) public data: { categoryId: number }
  ) {}

  ngOnInit(): void {
    this.attributeService.getAttributesByCategoryId(this.data.categoryId).subscribe((attributes) => {
      this.attributes = attributes;
      attributes.forEach((attribute: any) => {
        this.attributeValuesMap.set(attribute.id, []);
        this.selectedAttributes[attribute.id] = [];
        this.loadValues(attribute.id);
      });
    });
  }

  loadValues(attributeId: number): void {
    this.attributeService.getValuesByAttributeId(attributeId).subscribe((values) => {
      this.attributeValuesMap.set(attributeId, values);
    });
  }

  onValueChange(selectedValues: string[], attributeId: number): void {
    this.selectedAttributes[attributeId] = selectedValues;
  }

  saveAttributes(): void {
    const selectedAttributesArray = Object.entries(this.selectedAttributes).map(([id, values]) => ({
      attributeId: Number(id),
      values: values,
    }));
    this.dialogRef.close(selectedAttributesArray);
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
