import {Component, EventEmitter, Input, OnChanges, OnInit, Output} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {addPeopleModelPayload} from "./model/add-people.model";
import {ModalComponent} from "../../../../../shared/components/modal/modal.component";
import {TextBoxComponent} from "../../../../../shared/components/text-box/text-box.component";
import {ModalConfig} from "../../../../../shared/components/modal/models/reusable-modal.model";

@Component({
  selector: 'app-add-modal',
  imports: [
    ModalComponent,
    ReactiveFormsModule,
    TextBoxComponent,
    ModalComponent,
    TextBoxComponent
  ],
  templateUrl: './add-modal.component.html',
  styleUrl: './add-modal.component.scss'
})
export class AddModalComponent implements OnInit,OnChanges{
  addPeopleForm: FormGroup;
  isSubmit = false;

  @Input() show: boolean = false;
  @Output() onClose = new EventEmitter<void>();
  @Output() onSubmit = new EventEmitter<addPeopleModelPayload>();

  addPeople: ModalConfig = {
    show: false,
    title: 'Client Contact Person',
    showActionButton: true,
    actionLabel: 'Save'
  };

  constructor(private formBuilder: FormBuilder) {
    this.addPeopleForm = this.formBuilder.group({
      name: ['', Validators.required],
      Designation: ['', Validators.required],
      number: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {
    this.updateModalConfig();
  }

  ngOnChanges() {
    this.updateModalConfig();
    if (this.show) {
      this.resetForm();
    }
  }

  private updateModalConfig() {
    this.addPeople.show = this.show;
  }

  handleModalClose() {
    this.onClose.emit();
  }

  handleSubmit() {
    if (this.addPeopleForm.valid && !this.isSubmit) {
      this.isSubmit = true;

      const value = this.addPeopleForm.getRawValue();
      const payload: addPeopleModelPayload = {
        name: value.name ?? '',
        Designation: value.Designation ?? '',
        number: value.number ?? '',
        email: value.email ?? '',
      };

      console.log('payload: ', payload);
      this.onSubmit.emit(payload);

      setTimeout(() => {
        this.resetForm();
        this.isSubmit = false;
      }, 1000);
    } else {
      console.log('Form is invalid');
      this.markFormGroupTouched();
    }
  }

  private resetForm() {
    this.addPeopleForm.reset();
  }

  private markFormGroupTouched() {
    Object.keys(this.addPeopleForm.controls).forEach(key => {
      this.addPeopleForm.get(key)?.markAsTouched();
    });
  }
}
