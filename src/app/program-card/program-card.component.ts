import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { Program } from '../models/program';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { ProgramDetailsComponent } from '../program-details/program-details.component';
import { PaymentDialogComponent } from '../payment-dialog/payment-dialog.component';
import { SearchComponent } from '../search/search.component';
import { FilterComponent } from '../filter/filter.component';

@Component({
  selector: 'app-program-card',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatMenuModule, MatIconModule, RouterModule, CommonModule, MatSidenavModule, MatListModule, MatCardModule, MatPaginatorModule],
  templateUrl: './program-card.component.html',
  styleUrls: ['./program-card.component.css'],
})
export class ProgramCardComponent implements OnInit, OnChanges {
  @Input() programs: Program[] = [];  
  @Input() title: string = '';
  @Input() size: number = 3;  
  @Input() pageSizeOptions: number[] = [3, 10, 20]; 

  pagedPrograms: Program[] = [];
  resetPrograms: Program[] = [];
  currentPage = 0;                     
  length = 0;                          

  constructor(private dialog: MatDialog,) {}

  ngOnInit(): void {
    this.length = this.programs.length;
    this.updatePagedPrograms(this.programs);
  }
  

  ngOnChanges(): void {
    this.resetPrograms = [...this.programs]; 
    if (this.programs.length) {
      console.log('Programs data:', this.programs); 
      this.length = this.programs.length;
      this.updatePagedPrograms(this.programs);
    }
  }
  

  private updatePagedPrograms(setPrograms: Program[]): void {
    const start = this.currentPage * this.size;
    const end = start + this.size;
    this.pagedPrograms = setPrograms.slice(start, end);
  }

  onPageChange(event: PageEvent): void {
    this.size = event.pageSize;
    this.currentPage = event.pageIndex;
    this.updatePagedPrograms(this.programs);
  }

  viewDetails(program: any) {
    this.dialog.open(ProgramDetailsComponent, {
      width: '600px',
      data: { program }, 
    });
  }

  openPaymentDialog(program: any) {
    this.dialog.open(PaymentDialogComponent, {
      width: '600px',
      data: { program }
    });
  }

  public openSearchDialog(): void {
    const dialogRef = this.dialog.open(SearchComponent, {
      data: { programs: this.programs },
      width: '600px',
      height:'600px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.programs = result;
        this.updatePagedPrograms(this.programs);
      }
    });
  }

  public openFilterDialog(): void {
    const dialogRef = this.dialog.open(FilterComponent, {
     data: { programs: this.programs },
     width: '600px',
   });

   dialogRef.afterClosed().subscribe((result) => {
     if (result) {
       this.programs = result;
       this.updatePagedPrograms(this.programs);
     }
   });
 }

 public restartPage(): void {
  this.programs = [...this.resetPrograms]; 
  this.currentPage = 0; 
  this.updatePagedPrograms(this.programs); 
}
  
  
}
