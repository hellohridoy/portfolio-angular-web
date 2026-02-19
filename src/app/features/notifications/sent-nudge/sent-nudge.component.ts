import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {NudgeOption} from "./model/sent-nudge.model";

@Component({
  selector: 'app-send-nudge',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './send-nudge.component.html',
  styleUrls: ['./send-nudge.component.scss']
})
export class SendNudgeComponent {
  isVisible = true;

  nudgeOptions: NudgeOption[] = [
    {
      id: 'calculus',
      label: 'Calculus',
      icon: '📱',
      checked: false
    },
    {
      id: 'email',
      label: 'Email',
      icon: '✉️',
      checked: false
    },
    {
      id: 'teams',
      label: 'Teams',
      icon: '👥',
      checked: false
    }
  ];

  onClose(): void {
    this.isVisible = false;
  }

  onSend(): void {
    const selectedOptions = this.nudgeOptions
      .filter(option => option.checked)
      .map(option => option.label);

    if (selectedOptions.length > 0) {
      console.log('Sending nudge via:', selectedOptions);
      // Implement your send logic here
      this.onClose();
    } else {
      console.log('Please select at least one option');
    }
  }

  toggleOption(option: NudgeOption): void {
    option.checked = !option.checked;
  }
}
