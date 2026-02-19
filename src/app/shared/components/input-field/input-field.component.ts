import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-input-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './input-field.component.html',
})
export class InputFieldComponent {
  @Input() formGroup!: FormGroup;
  @Input() controlName!: string;
  @Input() type: string = 'text';
  @Input() placeholder: string = '';
  @Input() label: string = '';
  @Input() errorMessage: string = '';
  @Input() icon: string = '';
  @Input() customClasses: string = '';

  passwordVisible: boolean = false;

  get control(): FormControl {
    return this.formGroup.get(this.controlName) as FormControl;
  }

  getIconClass(): string {
    const iconClasses: { [key: string]: string } = {
      user: 'fas fa-user',
      lock: 'fas fa-lock',
      email: 'fas fa-envelope',
      phone: 'fas fa-phone',
      eye: 'fas fa-eye',
      'eye-slash': 'fas fa-eye-slash',
      calendar: 'fas fa-calendar',
      search: 'fas fa-search'
    };

    return iconClasses[this.icon] || this.icon;
  }

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
    this.type = this.passwordVisible ? 'text' : 'password';
  }
}
