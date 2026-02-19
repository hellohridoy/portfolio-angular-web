import { Component } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Router } from '@angular/router';

import { AllocationUpdateComponent } from './components/allocation-update/allocation-update.component';
import { ResourceAssigningComponent } from './components/resource-assigning/resource-assigning.component';
import { ReusableButtonComponent } from '../../shared/components/reusable-button/reusable-button.component';
import { ReusableButtonConfig } from '../../shared/components/reusable-button/models/reusable-button.model';
import { COLORS } from '../../shared/constants/app-constant';

@Component({
  selector: 'app-approval',
    imports: [

        CommonModule,
        AllocationUpdateComponent,
        ResourceAssigningComponent,
        ReusableButtonComponent
    ],
  templateUrl: './approval.component.html',
  standalone: true,
  styleUrl: './approval.component.scss'
})
export class ApprovalComponent {
  activeTab: string = 'allocation_update';

  approvalHistoryButtonConfig: ReusableButtonConfig = {
    label: 'Approval History',
    customTextColor: COLORS.APPROVAL.SELECT_ALL_TEXT,
    customBorderColor: COLORS.APPROVAL.SELECT_ALL_BORDER,
    customBackgroundColor: COLORS.WHITE
  };

  constructor(private router: Router) {}

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  onApprovalHistoryClick(): void {
    this.router.navigate(['/approval/history']);
  }
}
