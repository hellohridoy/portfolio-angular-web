import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgClass} from "@angular/common";

@Component({
  selector: 'app-log-out-modal',
  imports: [
    NgClass
  ],
  templateUrl: './log-out-modal.component.html',
  styleUrl: './log-out-modal.component.scss'
})
export class LogOutModalComponent {

  @Input() show: boolean = false;
  @Input() title: string = 'Confirm Action';
  @Input() description: string = 'Are you sure you want to continue?';
  @Input() confirmLabel: string = 'Yes';
  @Input() cancelLabel: string = 'No';
  @Input() icon: string = 'logout'; // default to logout icon
  @Input() danger: boolean = false; // true = red button, false = purple

  @Output() onConfirm = new EventEmitter<void>();
  @Output() onCancel = new EventEmitter<void>();


  confirm() {
    this.onConfirm.emit();
  }

  cancel() {
    this.onCancel.emit();
  }

}
