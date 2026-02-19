import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PortfolioApiService } from '../../core/services/portfolio-api.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  statusMessage = '';

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(3000)]]
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly api: PortfolioApiService
  ) {}

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.api.submitContact(this.form.getRawValue()).subscribe({
      next: () => {
        this.statusMessage = 'Message sent successfully.';
        this.form.reset({ name: '', email: '', message: '' });
      },
      error: () => {
        this.statusMessage = 'Failed to submit message. Please try again.';
      }
    });
  }
}
