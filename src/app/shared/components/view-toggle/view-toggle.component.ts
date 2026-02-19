import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-view-toggle',
  standalone: true,
  imports: [NgClass],
  templateUrl: './view-toggle.component.html',
  styleUrls: ['./view-toggle.component.scss'],
})
export class ViewToggleComponent {
  @Input() config: { selectedView: 'individual' | 'team', canAccessTeamView?: boolean } = {
    selectedView: 'individual',
    canAccessTeamView: false,
  };
  @Output() viewChange = new EventEmitter<'individual' | 'team'>();

  onViewChange(view: 'individual' | 'team') {
    if (view === 'team' && !this.config.canAccessTeamView) {
      return;
    }
    this.viewChange.emit(view);
  }
}
