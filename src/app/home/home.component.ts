import { Component, OnInit } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import { User } from '../models/user';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RssFeedService } from '../services/rss-feed.service';
import { MatCardModule } from '@angular/material/card';
import { parseString } from 'xml2js';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatToolbarModule,MatCardModule, MatButtonModule, MatMenuModule, MatIconModule, RouterModule, CommonModule, MatSidenavModule, MatListModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{

  activeUser: User | null = null;
  facts: any[] = [];
  exercises: any[] = [];
  showFitnessFacts: boolean = true;

  constructor(private router: Router, private authService: AuthService, private rssFeedService: RssFeedService) { }


  ngOnInit() {

    this.router.events.subscribe(() => {
      this.showFitnessFacts = this.router.url === '/home';
    });

    if (typeof window.localStorage !== 'undefined') {
    const userData = window.localStorage.getItem('user');
    if (userData) {
      this.activeUser = JSON.parse(userData);
    }
  }
    this.loadFacts();
    this.loadDailyExercises();
  }

  logOut(): void {
    this.authService.logOut();
    window.location.href = '';
  }

  logIn(): void {
    window.location.href = '/login';
  }

  editProfile(): void {
    window.location.href = '/update'
  }

  private loadFacts(): void {
    this.rssFeedService.getRssFeed().subscribe(
      async (data: any) => {
        this.facts = await this.parseXml(data);
      },
      (error: any) => {
        console.error('Error consuming RSS feed:', error);
      }
    );
  }
  private parseXml(data: string): Promise<any[]> {
    return new Promise((resolve, reject) => {
      parseString(data, { explicitArray: false }, (err, result) => {
        if (err) {
          console.error('Error parsing XML:', err);
          reject(err);
          return;
        }
  
        const items = result?.rss?.channel?.item || [];
        const parsedItems = items.map((item: any) => ({
          title: item.title,        
          link: item.link,           
          description: item.description, 
        }));

        resolve(parsedItems);
      });
    });
  }
  
  
  private loadDailyExercises(): void {
    this.rssFeedService.getDailyExercises().subscribe(
      data => {
        if (Array.isArray(data)) {
          this.exercises = data;
        } else {
          console.error('Očekivao sam niz, ali dobio sam: loadDailyExercises', data);
        }
      },
      error => {
        console.error('Greška prilikom učitavanja dnevnih vežbi:', error);
      }
    );
  }

  
}



