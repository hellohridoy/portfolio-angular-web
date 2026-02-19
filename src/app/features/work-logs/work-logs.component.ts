import { Component, OnInit, OnDestroy } from '@angular/core';
import { TitleWithButtonComponent } from "../../shared/components/title-with-button/title-with-button.component";
import { ViewToggleComponent } from "../../shared/components/view-toggle/view-toggle.component";
import { WorkLogsTeamViewComponent } from "./team-view/work-logs-team-view.component";
import { CurrentUserService } from "../dashboard/services/current-user.service";
import { WorkLogsIndividualViewComponent } from "./individual-view/work-logs-individual-view.component";
import { CommonModule } from "@angular/common";
import {
  AddWorkLogModalComponent
} from "../../layout/main-layout/sidebar/add-work-log-modal/add-work-log-modal.component";
import { Subscription } from 'rxjs';
import {WorkLogUpdateService} from "../../layout/main-layout/sidebar/work-log-modals/service/work-log-update.service";

@Component({
  selector: 'app-work-logs',
  imports: [
    CommonModule,
    TitleWithButtonComponent,
    ViewToggleComponent,
    WorkLogsTeamViewComponent,
    WorkLogsIndividualViewComponent,
    AddWorkLogModalComponent,
  ],
  templateUrl: './work-logs.component.html',
  standalone: true,
  styleUrl: './work-logs.component.scss'
})
export class WorkLogsComponent implements OnInit, OnDestroy {
  selectedView: 'individual' | 'team' = 'individual';
  canAccessTeamView = false;

  workLogAddedTrigger = 0;
  showAddModal = false;
  private workLogUpdateSubscription!: Subscription;

  constructor(
    private currentUserService: CurrentUserService,
    private workLogUpdateService: WorkLogUpdateService
  ) {}

  ngOnInit() {
    this.currentUserService.loadCurrentUser().subscribe({
      next: (user) => {
        this.canAccessTeamView = this.currentUserService.hasReportees();
        console.log('Work Logs Container - Can access team view:', this.canAccessTeamView);
      },
      error: (error) => {
        console.error('Error loading user profile:', error);
      }
    });

    // Subscribe to work log updates from ANY source
    this.workLogUpdateSubscription = this.workLogUpdateService.workLogAdded$.subscribe({
      next: (workLog) => {
        console.log('🔵 WorkLogsComponent: Received work log update from shared service', workLog);
        this.handleWorkLogAddition(workLog);
      }
    });
  }

  ngOnDestroy() {
    if (this.workLogUpdateSubscription) {
      this.workLogUpdateSubscription.unsubscribe();
    }
  }

  onHeaderViewChange(view: 'individual' | 'team') {
    if (view === 'team' && !this.canAccessTeamView) {
      console.warn('Team view not accessible');
      return;
    }
    this.selectedView = view;
  }

  onWorkLogAdded(newWorkLog: any) {
    console.log('🔵 WorkLogsComponent: Work log added via main modal');
    this.handleWorkLogAddition(newWorkLog);
  }

  private handleWorkLogAddition(workLog: any) {
    console.log('🔵 Step 1: Handling work log addition');
    console.log('🔵 Step 2: Received data:', workLog);
    console.log('🔵 Step 3: Current trigger value:', this.workLogAddedTrigger);

    this.workLogAddedTrigger++;

    console.log('🔵 Step 4: New trigger value:', this.workLogAddedTrigger);

    if (this.showAddModal) {
      this.closeAddModal();
    }
  }

  openAddModal() {
    console.log('🟢 Opening modal from main page');
    this.showAddModal = true;
  }

  closeAddModal() {
    console.log('🟢 Closing modal from main page');
    this.showAddModal = false;
  }
}
