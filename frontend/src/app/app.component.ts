import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface WeatherForecast {
  date: string;
  temperatureC: number;
  summary?: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main style="font-family: Arial, sans-serif; padding: 1rem;">
      <h1>Demo App — Weather</h1>
      <button (click)="load()">Refresh</button>
      <p *ngIf="loading">Loading…</p>
      <ul>
        <li *ngFor="let f of forecasts">
          <strong>{{ f.date }}</strong> — {{ f.temperatureC }}°C — {{ f.summary }}
        </li>
      </ul>
      <p *ngIf="error" style="color:tomato">Error: {{ error }}</p>
    </main>
  `
})
export class AppComponent implements OnInit {
  forecasts: WeatherForecast[] = [];
  loading = false;
  error: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.error = null;
    this.http.get<WeatherForecast[]>('http://localhost:5000/api/weather')
      .subscribe({
        next: data => { this.forecasts = data; this.loading = false; },
        error: err => { this.error = err?.message ?? String(err); this.loading = false; }
      });
  }
}
