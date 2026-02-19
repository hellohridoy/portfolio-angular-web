import { Component, EventEmitter, Input, Output, SimpleChanges, OnChanges } from '@angular/core';
import { ChipModel } from '../../../../shared/components/chip/model/chip.model';
import { ChipComponent } from "../../../../shared/components/chip/chip.component";
import { PrimaryButtonComponent } from "../../../../shared/components/primary-button/primary-button.component";
import { WorkLogData } from "./models/work-log.models";
import { AddWorkLogModalComponent } from "../add-work-log-modal/add-work-log-modal.component";
import { NgOptimizedImage } from "@angular/common";
import { ModalComponent } from "../../../../shared/components/modal/modal.component";
import { ModalConfig } from '../../../../shared/components/modal/models/reusable-modal.model';

@Component({
  selector: 'app-work-logs-modal',
  imports: [
    ChipComponent,
    PrimaryButtonComponent,
    AddWorkLogModalComponent,
    NgOptimizedImage,
    ModalComponent
  ],
  templateUrl: './work-log-modals.component.html',
  styleUrl: './work-log-modals.component.scss'
})
export class WorkLogsModalComponent implements OnChanges {
  showAddWorkLogModal = false;

  @Input() show: boolean = false;
  @Input() workLogData: WorkLogData = {
    date: '',
    logsRecorded: '',
    totalLogged: '',
    sections: []
  };

  @Input() modalConfig: ModalConfig = {
    show: false,
    title: 'Work Logs',
    showActionButton: false,
    actionLabel: 'Add Work Log'
  };

  @Output() onWorkLogAdded = new EventEmitter<any>();
  @Output() onClose = new EventEmitter<void>();

  ngOnChanges(changes: SimpleChanges) {
    // Update modalConfig when show input changes
    if (changes['show']) {
      this.modalConfig = {
        ...this.modalConfig,
        show: this.show
      };
    }
  }

  openAddWorkLogModal() {
    console.log('🟢 Opening Add Work Log Modal from WorkLogsModalComponent');
    this.showAddWorkLogModal = true;
  }

  handleAddWorkLogClose() {
    console.log('🟢 Closing Add Work Log Modal');
    this.showAddWorkLogModal = false;
  }

  handleModalClose() {
    console.log('🟢 Closing main modal');
    this.onClose.emit();
  }

  onAddWorkLogModalWorkLogAdded(event: any) {
    console.log('🔵 WorkLogsModalComponent: Work log added event received', event);

    // Forward the event to the parent component (WorkLogsComponent)
    this.onWorkLogAdded.emit(event);

    // Close the add work log modal
    this.handleAddWorkLogClose();
  }

  getChipConfig(category: string, categoryColor: string): ChipModel {
    return {
      title: category,
      classes: `${categoryColor} text-[8px] font-extrabold tracking-[1px]`
    };
  }
}
