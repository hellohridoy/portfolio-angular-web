import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { PortfolioApiService } from '../../core/services/portfolio-api.service';
import { Education, Experience, Skill } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements OnInit {
  skills: Skill[] = [];
  experience: Experience[] = [];
  education: Education[] = [];

  constructor(private readonly api: PortfolioApiService) {}

  ngOnInit(): void {
    this.api.getSkills().subscribe(data => (this.skills = data));
    this.api.getExperience().subscribe(data => (this.experience = data));
    this.api.getEducation().subscribe(data => (this.education = data));
  }

  downloadCv(): void {
    this.api.downloadCv();
  }
}
