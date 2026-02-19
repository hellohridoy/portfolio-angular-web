import { Component, OnInit } from '@angular/core';
import { ReusableDropdownComponent } from '../../../../shared/components/dropdown/dropdown.component';
import { TextBoxComponent } from "../../../../shared/components/text-box/text-box.component";
import { DropdownConfig, DropdownOption } from "../../../../shared/models/dropdown-config.model";
import { TextBoxConfig } from "../../../../shared/models/text_box_config.model";
import { CreateProjectService } from "../../services/create-project.service";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import {DateInputComponent} from "../../../../shared/components/date-input/date-input.component";
import {TitleComponent} from "../../../../shared/components/title/title.component";

@Component({
  selector: 'app-project-information',
  imports: [
    TextBoxComponent,
    ReusableDropdownComponent,
    ReactiveFormsModule,
    DateInputComponent,
    TitleComponent
  ],
  templateUrl: './project-information.component.html',
  styleUrl: './project-information.component.scss'
})
export class ProjectInformationComponent implements OnInit {
  dropdownConfigs: DropdownConfig[] = [];
  filterForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private createProjectService: CreateProjectService
  ) {}

  ngOnInit() {
    this.filterForm = this.fb.group({
      projectName: [{ value: '', disabled: false }, Validators.required],
      companyName: [{ value: '', disabled: false }, Validators.required],
      valuation: [{ value: '', disabled: false }, Validators.required],
      uniqueIdentifier: [{ value: '', disabled: false }, Validators.required],
      jiraProjectLink: [{ value: '', disabled: false }, Validators.required],
      assignedDate: [null],
      queryText: [''],
    });

    this.loadDropdownConfigs();
  }

  titleConfig = {
    title: 'Project Information',
    size:20
  };

  private loadDropdownConfigs() {
    this.dropdownConfigs = this.createProjectService.getDropdownConfigs();
  }

  projectName: TextBoxConfig = {
    label: 'Project Name',
    placeholder: '',
    type: 'text',
  };

  companyNameConfig: TextBoxConfig = {
    label: 'Client/Company Name',
    placeholder: '',
    type: 'text',
  };

  valuation: TextBoxConfig = {
    label: 'Valuation (৳) ',
    placeholder: '',
    type: 'text',
  };

  uniqueIdentifier: TextBoxConfig = {
    label: 'Monday.com Unique Identifier',
    placeholder: '',
    type: 'text',
  };

  jiraProjectLink: TextBoxConfig = {
    label: 'Jira Project Link',
    placeholder: '',
    type: 'text',
  };


  onSelectionChange(fieldName: string, selection: DropdownOption | DropdownOption[] | null) {
    this.filterForm.get(fieldName)?.setValue(selection);
  }

  getDropdownOptions(type: string): DropdownOption[] | undefined {
    const config = this.dropdownConfigs.find(option => option.id === type);
    return config ? config.options : [];
  }
}
