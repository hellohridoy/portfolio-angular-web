import {Component, EventEmitter, Input, OnChanges, OnInit, Output} from '@angular/core';
import {ModalConfig} from "../../../../shared/components/modal/models/reusable-modal.model";
import {ModalComponent} from "../../../../shared/components/modal/modal.component";
import {CreateProjectService} from "../../services/create-project.service";
import {DateInputComponent} from "../../../../shared/components/date-input/date-input.component";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors, ValidatorFn,
  Validators
} from "@angular/forms";
import {TextBoxComponent} from "../../../../shared/components/text-box/text-box.component";
import {TextBoxConfig} from "../../../../shared/models/text_box_config.model";
import {AddMilestone} from "../../models/milestone.model";

@Component({
  selector: 'app-add-milestone',
  imports: [
    ModalComponent,
    DateInputComponent,
    FormsModule,
    ReactiveFormsModule,
    TextBoxComponent,
  ],
  templateUrl: './add-milestone.component.html',
  styleUrl: './add-milestone.component.scss'
})
export class AddMilestoneComponent implements OnInit, OnChanges{
  @Input() show: boolean = false;
  @Output() onClose = new EventEmitter<void>();
  @Output() onAddWorkLog = new EventEmitter<AddMilestone>();
  selected: 'billable' | 'non-billable' = 'billable';

  constructor(
    private fb: FormBuilder,
    private selectionService: CreateProjectService) {}
    filterForm!: FormGroup;

  modalConfig: ModalConfig = {
    show: false,
    title: 'Add Milestone',
    showActionButton: true,
    actionLabel: 'Add'
  };

  ngOnInit() {
    this.filterForm = this.fb.group({
          milestoneName: ['', Validators.required],
          milestoneWeight: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
          milestoneStartDate: [null, Validators.required],
          milestoneEndDate: [null, Validators.required],
        },
        { validators: this.dateRangeValidator } );

    this.filterForm.get('milestoneStartDate')?.valueChanges.subscribe(() => {
      this.filterForm.get('milestoneEndDate')?.reset();
    });

    this.selectionService.selectedOption$.subscribe(option => {
      this.selected = option;
    });
    this.updateModalConfig();
  }

  milestoneName: TextBoxConfig = {
    label: 'Milestone Name',
    placeholder: '',
    type: 'text',
  };

  milestoneWeight: TextBoxConfig = {
    label: 'Milestone Weight (%)',
    placeholder: '',
    type: 'number',
  };

  ngOnChanges() {
    this.updateModalConfig();
    if (this.show) {
      this.resetForm();
    }
  }

  private updateModalConfig() {
    this.modalConfig.show = this.show;
  }


  handleModalClose() {
    this.resetForm();
    this.onClose.emit();
  }

  private resetForm() {
    this.filterForm.reset();
  }

  handleAdd() {
    if (this.filterForm.invalid) {
      this.filterForm.markAllAsTouched();
      return;
    }

    const milestone: AddMilestone = {
      name: this.filterForm.value.milestoneName,
      weight: this.selected === 'billable' ? this.filterForm.value.milestoneWeight : undefined,
      startDate: this.filterForm.value.milestoneStartDate,
      endDate: this.filterForm.value.milestoneEndDate,
      type: this.selected
    };

    this.onAddWorkLog.emit(milestone);
    this.handleModalClose();
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.filterForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.filterForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['min']) return `Weight cannot be less than 0`;
      if (field.errors['max']) return `Weight cannot be more than 100`;
      if (field.errors['dateRangeInvalid']) return `End Date cannot be earlier than Start Date`;
    }
    return '';
  }
  onSelect(option: 'billable' | 'non-billable') {
    this.selectionService.setOption(option);
    this.selected = option;

    if (option === 'billable') {
      // Reset the form completely with billable validators
      this.filterForm.reset();
      this.filterForm.get('milestoneName')?.setValidators([Validators.required]);
      this.filterForm.get('startDate')?.setValidators([Validators.required]);
      this.filterForm.get('endDate')?.setValidators([Validators.required]);
      this.filterForm.get('milestoneWeight')?.setValidators([
        Validators.required,
        Validators.min(0),
        Validators.max(100)
      ]);
    } else {
      // Reset the form completely with non-billable validators
      this.filterForm.reset();
      this.filterForm.get('milestoneName')?.setValidators([Validators.required]);
      this.filterForm.get('startDate')?.setValidators([Validators.required]);
      this.filterForm.get('endDate')?.setValidators([Validators.required]);
      // weight field not required for non-billable
      this.filterForm.get('milestoneWeight')?.clearValidators();
    }

    // re-run validation checks
    Object.keys(this.filterForm.controls).forEach(controlName => {
      this.filterForm.get(controlName)?.updateValueAndValidity();
    });
  }

  dateRangeValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
    const start = group.get('milestoneStartDate')?.value;
    const end = group.get('milestoneEndDate')?.value;

    if (start && end && new Date(end) < new Date(start)) {
      return { dateRangeInvalid: true };
    }
    return null;
  };

}

