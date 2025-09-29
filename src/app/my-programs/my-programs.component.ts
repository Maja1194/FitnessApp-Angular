import { Component, OnInit } from '@angular/core';
import { Program } from '../models/program';
import { ProgramCardComponent } from '../program-card/program-card.component';
import { ProgramService } from '../services/program.service';

@Component({
  selector: 'app-my-programs',
  standalone: true,
  imports: [ProgramCardComponent],
  templateUrl: './my-programs.component.html',
  styleUrl: './my-programs.component.css'
})
export class MyProgramsComponent implements OnInit {
  programs: Program[] = [];
  totalPrograms = 0; 

  constructor(private programService: ProgramService) {}

  ngOnInit(): void {
    this.programService.getMyPrograms().subscribe(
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
