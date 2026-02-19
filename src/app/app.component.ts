import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';
import { PortfolioApiService } from './core/services/portfolio-api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [
    trigger('routeFade', [
      transition('* <=> *', [
        style({ opacity: 0, transform: 'translateY(6px)' }),
        animate('220ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class AppComponent implements OnInit {
  title = 'portfolio-fullstack';

  constructor(
    private readonly api: PortfolioApiService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
  }

  downloadCv(): void {
    this.api.downloadCv();
  }

  getRouteAnimationState(): string {
    return this.router.url;
  }
}
