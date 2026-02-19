import {Component, EventEmitter, Input, OnChanges, Output} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {ModalComponent} from "../../../../shared/components/modal/modal.component";
import {ModalConfig} from "../../../../shared/components/modal/models/reusable-modal.model";

@Component({
  selector: 'app-successful-project-create-modal',
    imports: [
        FormsModule,
        ModalComponent,
        ReactiveFormsModule,
    ],
  templateUrl: './successful-project-create-modal.component.html',
  styleUrl: './successful-project-create-modal.component.scss'
})
export class SuccessfulProjectCreateModalComponent implements OnChanges{
  @Input() show: boolean = false;
  @Output() onClose = new EventEmitter<void>();


  modalConfig: ModalConfig = {
    show: false,
    title: '',
    showActionButton: false,
  };

  ngOnChanges() {
    this.updateModalConfig();
  }

  private updateModalConfig() {
    this.modalConfig.show = this.show;
  }

  handleModalClose() {
    this.onClose.emit();
  }
}
