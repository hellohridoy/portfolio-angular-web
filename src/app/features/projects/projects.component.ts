import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioApiService } from '../../core/services/portfolio-api.service';
import { Project } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  category = '';
  search = '';
  categories: string[] = [];

  constructor(private readonly api: PortfolioApiService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.api.getProjects(0, 30, this.search, this.category).subscribe(res => {
      this.projects = res.content;
      this.categories = [...new Set(res.content.map(p => p.category).filter(Boolean))] as string[];
    });
  }
}
