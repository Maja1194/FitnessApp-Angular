import { Component, OnInit } from '@angular/core';
import { Program } from '../models/program';
import { ProgramCardComponent } from '../program-card/program-card.component';
import { ProgramService } from '../services/program.service';

@Component({
  selector: 'app-purchased-programs',
  standalone: true,
  imports: [ProgramCardComponent],
  templateUrl: './purchased-programs.component.html',
  styleUrl: './purchased-programs.component.css'
})
export class PurchasedProgramsComponent implements OnInit {
  programs: Program[] = [];
  totalPrograms = 0; 

  constructor(private programService: ProgramService) {}

  ngOnInit(): void {
    this.programService.getPurchasedPrograms().subscribe(
      (data) => {
        this.programs = data;
        this.totalPrograms = data.length;
      },
      (error) => {
        console.error('Error fetching programs:', error.message);
      }
    );
  }

}
