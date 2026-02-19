import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Milestone} from "../../../features/create-project/models/milestone.model";

@Component({
  selector: 'app-timeline-card',
  standalone: true,
  templateUrl: './timeline-card.component.html',
  styleUrl: './timeline-card.component.scss'
})
export class TimelineCardComponent {
  @Input() milestone!: Milestone;
  @Output() action = new EventEmitter<Milestone>();

  onClick() {
    this.action.emit(this.milestone);
  }
}
