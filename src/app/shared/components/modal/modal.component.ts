import { Component, EventEmitter, Input, Output } from '@angular/core';
import {ModalConfig} from "./models/reusable-modal.model";
import {PrimaryButtonComponent} from "../primary-button/primary-button.component";
import {NgOptimizedImage} from "@angular/common";
import {svgName} from "../../utils/svg-path.util";

@Component({
  selector: 'app-modal',
  imports: [
    PrimaryButtonComponent,
    NgOptimizedImage,

  ],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent {

  @Input() config!: ModalConfig;

  @Output() onClose = new EventEmitter<void>();
  @Output() onAction = new EventEmitter<void>();
  @Output() onExtraAction = new EventEmitter<void>();
  svgName = svgName; // expose global function


  closeModal() {
    this.onClose.emit();
  }

  handleAction() {
    this.onAction.emit();
  }
  handleExtraAction() {
    this.onExtraAction.emit();
  }


}
