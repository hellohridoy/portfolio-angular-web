import { Component, input, OnInit, output, signal } from '@angular/core';
import { DashboardHeaderConfig } from "../../model/dashboard.model";
import { ViewToggleComponent } from "../../../../shared/components/view-toggle/view-toggle.component";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: 'app-dashboard-header',
  imports: [ViewToggleComponent],
  templateUrl: './dashboard-header.component.html',
  standalone: true,
  styleUrl: './dashboard-header.component.scss'
})
export class DashboardHeaderComponent implements OnInit {
  selectedView = signal<'individual' | 'team'>('individual');
  showHeader = true;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.showHeader = !params.has('userId');
    });
  }

  // Header config input
  config = input<DashboardHeaderConfig>({
    title: '',
    subtitle: '',
    name: '',
    countValue: 0,
    format: ''
  });

  // New input for team view access
  canAccessTeamView = input<boolean>(false);

  // Output for view change
  viewChange = output<'individual' | 'team'>();

  onViewChange(view: 'individual' | 'team') {
    this.selectedView.set(view);
    this.viewChange.emit(view);
  }
}
