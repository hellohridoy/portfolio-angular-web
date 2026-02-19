import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  Certificate,
  Education,
  Profile,
  Project,
  ProgrammingSkill,
  Skill,
  SocialLink
} from '../models/portfolio.models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PortfolioApiService {
  private readonly apiUrl = environment.apiUrl;
  private readonly userId = environment.userId;

  constructor(private readonly http: HttpClient) {}

  getProfile(): Observable<Profile> {
    return this.http.get<Profile>(`${this.apiUrl}/users/${this.userId}/profile`);
  }

  getSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(`${this.apiUrl}/users/${this.userId}/skills`);
  }

  getProgramming(): Observable<ProgrammingSkill[]> {
    return this.http.get<ProgrammingSkill[]>(`${this.apiUrl}/users/${this.userId}/programming`);
  }

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/users/${this.userId}/projects`);
  }

  getSocialLinks(): Observable<SocialLink[]> {
    return this.http.get<SocialLink[]>(`${this.apiUrl}/users/${this.userId}/social`);
  }

  getPrimaryCertificates(): Observable<Certificate[]> {
    return this.http.get<Certificate[]>(`${this.apiUrl}/users/${this.userId}/certificates/primary`);
  }

  getSecondaryCertificates(): Observable<Certificate[]> {
    return this.http.get<Certificate[]>(`${this.apiUrl}/users/${this.userId}/certificates/secondary`);
  }

  getBsc(): Observable<Education | null> {
    return this.http.get<Education | null>(`${this.apiUrl}/users/${this.userId}/education/bsc`);
  }

  getMsc(): Observable<Education | null> {
    return this.http.get<Education | null>(`${this.apiUrl}/users/${this.userId}/education/msc`);
  }

  downloadCv(): void {
    window.open(`${this.apiUrl}/users/${this.userId}/cv/download`, '_blank');
  }

  submitContact(payload: { name: string; email: string; message: string }): Observable<{ message: string; id: number }> {
    return this.http.post<{ message: string; id: number }>(`${this.apiUrl}/contact`, {
      ...payload,
      userId: this.userId
    });
  }
}
