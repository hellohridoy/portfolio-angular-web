import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss'
})
export class TestimonialsComponent {
  testimonials = [
    {
      quote: 'Consistently delivered high-quality features with strong ownership and engineering rigor.',
      author: 'Engineering Manager, TechNova'
    },
    {
      quote: 'Excellent at translating complex requirements into clean, maintainable full-stack solutions.',
      author: 'Product Lead, EduCore'
    },
    {
      quote: 'Reliable collaborator who improved both system architecture and team delivery speed.',
      author: 'Senior Architect, CloudWorks'
    }
  ];
}
