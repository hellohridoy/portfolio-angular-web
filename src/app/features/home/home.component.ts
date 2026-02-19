import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PortfolioApiService } from '../../core/services/portfolio-api.service';
import {
  Certificate,
  Education,
  Profile,
  Project,
  ProgrammingSkill,
  Skill,
  SocialLink
} from '../../core/models/portfolio.models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  profile: Profile | null = null;
  skills: Skill[] = [];
  programming: ProgrammingSkill[] = [];
  projects: Project[] = [];
  socials: SocialLink[] = [];
  primaryCerts: Certificate[] = [];
  secondaryCerts: Certificate[] = [];
  bsc: Education | null = null;
  msc: Education | null = null;

  categories: string[] = [];

  services = [
    { title: 'Backend Engineering', desc: 'Secure REST APIs, microservices, and high-throughput systems.' },
    { title: 'Frontend Development', desc: 'Angular apps with scalable component systems and clean UX.' },
    { title: 'Database & Performance', desc: 'PostgreSQL tuning, query optimization, caching strategies.' },
    { title: 'DevOps & Delivery', desc: 'CI/CD pipelines, Dockerized deployments, monitoring.' }
  ];

  blogPosts = [
    { title: 'Scaling Spring Boot APIs for High Traffic', date: 'January 8, 2023', tag: 'ENGINEERING' },
    { title: 'Angular Performance Patterns for Large Apps', date: 'January 8, 2023', tag: 'ENGINEERING' },
    { title: 'PostgreSQL Indexing Strategies That Work', date: 'January 8, 2023', tag: 'DATABASE' }
  ];

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(3000)]]
  });

  formStatus = '';

  constructor(
    private readonly api: PortfolioApiService,
    private readonly fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.api.getProfile().subscribe(profile => (this.profile = profile));
    this.api.getSkills().subscribe(res => (this.skills = res));
    this.api.getProgramming().subscribe(res => (this.programming = res));
    this.api.getProjects().subscribe(res => {
      this.projects = res;
      this.categories = [...new Set(res.map(p => p.category).filter(Boolean))] as string[];
    });
    this.api.getSocialLinks().subscribe(res => (this.socials = res));
    this.api.getPrimaryCertificates().subscribe(res => (this.primaryCerts = res));
    this.api.getSecondaryCertificates().subscribe(res => (this.secondaryCerts = res));
    this.api.getBsc().subscribe(res => (this.bsc = res));
    this.api.getMsc().subscribe(res => (this.msc = res));
  }

  downloadCv(): void {
    this.api.downloadCv();
  }

  submitContact(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.api.submitContact(this.form.getRawValue()).subscribe({
      next: () => {
        this.formStatus = 'Message sent successfully.';
        this.form.reset({ name: '', email: '', message: '' });
      },
      error: () => {
        this.formStatus = 'Failed to send message. Try again.';
      }
    });
  }

  trackByTitle(_: number, item: { title?: string; name?: string }): string {
    return item.title ?? item.name ?? '';
  }
}
