import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatDialog } from "@angular/material/dialog";
import { MatIconModule } from "@angular/material/icon";
import { Chart, registerables } from 'chart.js';
import jsPDF from "jspdf";
import { ActivityEntryComponent } from "../activity-entry/activity-entry.component";
import { ActivityService } from "../services/activity.service";
import { AuthService } from "../services/auth.service";
import { UserService } from "../services/user.service";

@Component({
  selector: 'app-activity-tracker',
  standalone: true,
  imports: [
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    CommonModule 
  ],
  templateUrl: './activity-tracker.component.html',
  styleUrls: ['./activity-tracker.component.css'],
})
export class ActivityTrackerComponent implements OnInit {
  entries: any[] = [];
  weightChart: Chart | undefined;
  userId: number = 0;

  constructor(
    private userService: UserService,
    private activityService: ActivityService,
    private authService: AuthService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    const id = this.authService.getLoggedUser()?.id;
    Chart.register(...registerables);
    if (id !== undefined) this.userId = id;
    this.loadEntries();
    this.initWeightChart();
  }

  loadEntries(): void {
    this.activityService.getActivityLogsByUserId(this.userId).subscribe((entries: any) => {
      this.entries = entries;
      this.updateWeightChart();
    });
  }

  initWeightChart(): void {
    const ctx = (document.getElementById('weightChart') as HTMLCanvasElement).getContext('2d')!;
    this.weightChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [],
        datasets: [
          {
            label: 'Body Weight Over Time',
            data: [],
            borderColor: 'rgba(255, 255, 255, 1)', 
            backgroundColor: 'rgba(255, 255, 255, 0.2)', 
            fill: true,
          },
        ],
      },
      options: {
        plugins: {
          legend: {
            labels: {
              color: '#FFFFFF', 
            },
          },
        },
        scales: {
          x: {
            ticks: {
              color: '#FFFFFF', 
            },
            grid: {
              color: '#FFFFFF', 
            },
          },
          y: {
            ticks: {
              color: '#FFFFFF', 
            },
            grid: {
              color: '#FFFFFF', 
            },
          },
        },
      },
    });
  }
  

  updateWeightChart(): void {
    const labels = this.entries.map((entry: any) => new Date(entry.date).toLocaleDateString());
    const data = this.entries.map((entry: any) => entry.weight); 
  
    this.weightChart?.data.labels?.splice(0, this.weightChart.data.labels.length, ...labels);
    this.weightChart?.data.datasets[0].data.splice(0, this.weightChart.data.datasets[0].data.length, ...data);
  
    this.weightChart?.update();
  }
  

  openAddActivityDialog(): void {
    const dialogRef = this.dialog.open(ActivityEntryComponent, {
      width: '400px',
      height: '600px',
      data: {},
    });
    
    dialogRef.afterClosed().subscribe(() => {
      this.loadEntries();
    });
  }

  generatePDF(): void {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Activity Journal', 14, 20);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Summary of Activities', 14, 30);

    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.5);
    doc.line(14, 32, 195, 32);

    let yPosition = 40;
    this.entries.forEach((entry: any, index: number) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.text(
        `${index + 1}. ${new Date(entry.date).toLocaleDateString()}: ${entry.exerciseType}, Duration: ${entry.duration} min, Intensity: ${entry.intensity}, Result: ${entry.result}, Weight: ${entry.bodyWeight} kg`,
        14,
        yPosition
      );
      yPosition += 14;
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 20;
      }
    });

    doc.save('activity-log.pdf');
  }
}
