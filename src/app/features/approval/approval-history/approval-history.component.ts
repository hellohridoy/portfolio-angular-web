import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { ReusableButtonComponent } from '../../../shared/components/reusable-button/reusable-button.component';
import { ReusableButtonConfig } from '../../../shared/components/reusable-button/models/reusable-button.model';
import { ReusableDropdownComponent } from '../../../shared/components/reusable-dropdown/reusable-dropdown.component';
import { ReusableDropdownConfig } from '../../../shared/components/reusable-dropdown/models/reusable-dropdown.model';
import { DateInputComponent } from '../../../shared/components/date-input/date-input.component';
import { svgName } from '../../../shared/utils/svg-path.util';
import { COLORS } from '../../../shared/constants/app-constant';
import { ApprovalHistoryItem, ApprovalStatus, ApprovalHistoryFilters } from './models/approval-history.model';

@Component({
  selector: 'app-approval-history',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ReusableButtonComponent, ReusableDropdownComponent, DateInputComponent],
  templateUrl: './approval-history.component.html',
  styleUrl: './approval-history.component.scss'
})
export class ApprovalHistoryComponent {

  // Form for filters
  filtersForm = new FormGroup({
    selectedDate: new FormControl(''),
    selectedStatus: new FormControl<ApprovalStatus | null>(null)
  });

  // Expose enums and colors to template
  ApprovalStatus = ApprovalStatus;
  colors = COLORS;

  // Status options for dropdown
  statusOptions = [
    { value: null, label: 'All Status' },
    { value: ApprovalStatus.ACCEPTED, label: 'Accepted' },
    { value: ApprovalStatus.REJECTED, label: 'Rejected' }
  ];

  approvalHistoryItems: ApprovalHistoryItem[] = [
    {
      id: '1',
      userName: 'Sumaiya Chowdhury Jerin',
      userImage: 'assets/images/avatars/sumaiya.jpg',
      date: 'Today',
      projectName: 'BRAC Banking Portal',
      fromPercentage: '40%',
      toPercentage: '50%',
      status: ApprovalStatus.ACCEPTED,
      type: 'allocation'
    },
    {
      id: '2',
      userName: 'Salman Ahamed Sobuj',
      userImage: 'assets/images/avatars/salman.jpg',
      date: 'Today',
      projectName: 'Portfolio Management Portal',
      fromPercentage: '50%',
      toPercentage: '50%',
      status: ApprovalStatus.REJECTED,
      type: 'allocation'
    },
    {
      id: '3',
      userName: 'Sharukh Khan Jaman',
      userImage: 'assets/images/avatars/sharukh.jpg',
      date: 'Today',
      projectName: 'Calculus Project Management',
      fromPercentage: '60%',
      toPercentage: '40%',
      status: ApprovalStatus.ACCEPTED,
      type: 'allocation'
    },

  ];

  refreshButtonConfig: ReusableButtonConfig = {
    svgIcon: svgName('refresh'),
    customTextColor: COLORS.APPROVAL.SELECT_ALL_TEXT,
    customBorderColor:  COLORS.WHITE,
    customBackgroundColor: COLORS.WHITE,
    customClasses: ['text-sm', 'px-3', 'py-2', 'rounded-lg'],
    iconWidth: 16,
    iconHeight: 16
  };

  statusDropdownConfig: ReusableDropdownConfig<{ value: ApprovalStatus | null, label: string }> = {
   // title: 'All Status',
    options: this.statusOptions,
    labelKey: 'label',
    valueKey: 'value',
    customClasses: ['min-w-[120px]', 'rounded-lg']
  };

  onRefresh(): void {
    console.log('Refreshing approval history...');
    // Add refresh logic here
  }

  onStatusChange(): void {
    console.log('Status filter changed:', this.filtersForm.get('selectedStatus')?.value);
    // Add filter logic here
  }

  onStatusDropdownChange(selectedOption: { value: ApprovalStatus | null, label: string } | null): void {
    console.log('Status dropdown changed:', selectedOption);
    const statusValue = selectedOption?.value || null;
    this.filtersForm.get('selectedStatus')?.setValue(statusValue);
    // Filter logic will be triggered by the getter
  }

  onDateChange(): void {
    console.log('Date filter changed:', this.filtersForm.get('selectedDate')?.value);
    // Add filter logic here
  }

  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    if (target) {
      target.src = 'assets/images/f_person.png';
    }
  }

  get totalRecords(): number {
    return this.approvalHistoryItems.length;
  }

  get filteredItems(): ApprovalHistoryItem[] {
    let filtered = [...this.approvalHistoryItems];

    const statusFilter = this.filtersForm.get('selectedStatus')?.value;
    if (statusFilter) {
      filtered = filtered.filter(item => item.status === statusFilter);
    }

    // Add date filtering logic if needed
    return filtered;
  }

  protected readonly COLORS = COLORS;
}
