import { Component, OnInit } from '@angular/core';
import { Program } from '../models/program';
import { ProgramService } from '../services/program.service';
import { ProgramCardComponent } from "../program-card/program-card.component";
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-all-programs',
  standalone: true,
  imports: [ProgramCardComponent],
  templateUrl: './all-programs.component.html',
  styleUrl: './all-programs.component.css'
})
export class AllProgramsComponent implements OnInit {
  programs: Program[] = [];
  pagedPrograms: Program[] = []; 
  totalPrograms = 0; 

  constructor(private programService: ProgramService) {}

  ngOnInit(): void {
    this.loadPrograms();
  }

  loadPrograms(): void {
    this.programService.getAllPrograms().subscribe(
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
