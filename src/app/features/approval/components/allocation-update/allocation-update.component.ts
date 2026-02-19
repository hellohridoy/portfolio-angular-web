import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule, ReactiveFormsModule, FormControl, FormGroup} from '@angular/forms';
import { ReusableButtonComponent } from '../../../../shared/components/reusable-button/reusable-button.component';
import { ReusableButtonConfig } from '../../../../shared/components/reusable-button/models/reusable-button.model';
import { svgName } from '../../../../shared/utils/svg-path.util';
import { COLORS } from '../../../../shared/constants/app-constant';
import {DateInputComponent} from "../../../../shared/components/date-input/date-input.component";
import { DateInputConfig } from '../../../../shared/components/date-input/model/date-input.model';
import { AllocationUpdate } from './models/allocation-update.model';
import {AllocationUpdateService} from "./service/allocation.service";

@Component({
  selector: 'app-allocation-update',
  imports: [CommonModule, FormsModule, ReusableButtonComponent, DateInputComponent, ReactiveFormsModule],
  templateUrl: './allocation-update.component.html',
  styleUrl: './allocation-update.component.scss'
})
export class AllocationUpdateComponent {
  selectAll: boolean = false;

  // Form for date input
  allocationForm = new FormGroup({
    assignedDate: new FormControl('')
  });

  // Expose colors to template
  colors = COLORS;
  allocationUpdates: AllocationUpdate[] = [];
  constructor(private allocationService: AllocationUpdateService) {}

  ngOnInit(): void {
    this.loadAllocationUpdates();
  }

  loadAllocationUpdates(): void {
    this.allocationService.getAllocationUpdates().subscribe(updates => {
      this.allocationUpdates = updates;
    });
  }

  rejectButtonConfig: ReusableButtonConfig = {
    label: 'Reject',
    svgIcon: svgName('reject'),
    svgIconPosition: 'left',
    customTextColor: COLORS.APPROVAL.REJECT_BUTTON,
    customBorderColor: COLORS.BORDER_MEDIUM,
    customBackgroundColor: COLORS.WHITE,
    customClasses: ['text-xs', 'px-4', 'py-1'],
    iconWidth: 14,
    iconHeight: 14
  };

  approveButtonConfig: ReusableButtonConfig = {
    label: 'Approve',
    svgIcon: svgName('approve'),
    svgIconPosition: 'left',
    customTextColor: COLORS.WHITE,
    customBorderColor: COLORS.APPROVAL.APPROVE_BUTTON,
    customBackgroundColor: COLORS.APPROVAL.APPROVE_BUTTON,
    customClasses: ['text-xs', 'px-4', 'py-1'],
    iconWidth: 14,
    iconHeight: 14
  };

  bulkRejectButtonConfig: ReusableButtonConfig = {
    label: 'Reject Selected',
    svgIcon: svgName('reject'),
    svgIconPosition: 'left',
    customTextColor: COLORS.APPROVAL.REJECT_BUTTON,
    customBorderColor: COLORS.BORDER_MEDIUM,
    customBackgroundColor: COLORS.WHITE,
    customClasses: ['text-xs', 'px-3', 'py-1'],
    iconWidth: 14,
    iconHeight: 14
  };

  bulkApproveButtonConfig: ReusableButtonConfig = {
    label: 'Approve Selected',
    svgIcon: svgName('approve'),
    svgIconPosition: 'left',
    customTextColor: COLORS.WHITE,
    customBorderColor: COLORS.APPROVAL.APPROVE_BUTTON,
    customBackgroundColor: COLORS.APPROVAL.APPROVE_BUTTON,
    customClasses: ['text-xs', 'px-3', 'py-1'],
    iconWidth: 14,
    iconHeight: 14
  };





  onSelectAllChange(): void {
    this.allocationUpdates.forEach(update => {
      update.isSelected = this.selectAll;
    });
  }

  onItemSelectionChange(item: AllocationUpdate): void {
    item.isSelected = !item.isSelected;
    this.updateSelectAllState();
  }

  onCheckboxChange(item: AllocationUpdate, event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    item.isSelected = checkbox.checked;
    this.updateSelectAllState();
  }

  updateSelectAllState(): void {
    const selectedCount = this.allocationUpdates.filter(item => item.isSelected).length;
    const totalCount = this.allocationUpdates.length;

    // Update selectAll state based on whether all items are selected
    this.selectAll = selectedCount === totalCount && totalCount > 0;
  }

  onReject(item: AllocationUpdate): void {
    console.log('Reject:', item.userName);
  }

  onApprove(item: AllocationUpdate): void {
    console.log('Approve:', item.userName);
  }

  onSelectDate(): void {
    console.log('Select date clicked');
  }

  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    if (target) {
      target.src = 'assets/images/f_person.png';
    }
  }

  bulkApprove(): void {
    const selectedItems = this.allocationUpdates.filter(item => item.isSelected);
    console.log('Bulk approve:', selectedItems.map(item => item.userName));
    // Add your bulk approve logic here
  }

  bulkReject(): void {
    const selectedItems = this.allocationUpdates.filter(item => item.isSelected);
    console.log('Bulk reject:', selectedItems.map(item => item.userName));
    // Add your bulk reject logic here
  }

  get selectedCount(): number {
    return this.allocationUpdates.filter(item => item.isSelected).length;
  }

  get totalCount(): number {
    return this.allocationUpdates.length;
  }

  get hasSelectedItems(): boolean {
    return this.selectedCount > 0;
  }

  get hasExactlyOneSelected(): boolean {
    return this.selectedCount === 1;
  }

  get hasMultipleSelected(): boolean {
    return this.selectedCount > 1;
  }

  get getSelectedItem(): AllocationUpdate | null {
    const selectedItems = this.allocationUpdates.filter(item => item.isSelected);
    return selectedItems.length === 1 ? selectedItems[0] : null;
  }
}
