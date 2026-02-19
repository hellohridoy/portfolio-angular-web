import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stepper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss'
})
export class StepperComponent {
  @Input() steps: string[] = [];
  @Input() currentStep = 0;

  @Output() stepChange = new EventEmitter<number>();

  goToStep(index: number) {
    if (index >= 0 && index < this.steps.length) {
      this.stepChange.emit(index);
    }
  }
}
