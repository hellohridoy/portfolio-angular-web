import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {ReusableDropdownComponent} from "../../../../shared/components/dropdown/dropdown.component";
import {DropdownConfig, DropdownOption} from "../../../../shared/models/dropdown-config.model";
import {CreateProjectService} from "../../services/create-project.service";
import {TitleComponent} from "../../../../shared/components/title/title.component";

@Component({
  selector: 'app-key-individuals',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    ReusableDropdownComponent,
    TitleComponent,
  ],
  templateUrl: './key-individuals.component.html',
  styleUrl: './key-individuals.component.scss'
})
export class KeyIndividualsComponent implements OnInit{
  dropdownConfigs: DropdownConfig[] = [];
  filterForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private createProjectService: CreateProjectService
  ) {}

  ngOnInit() {
    this.filterForm = this.fb.group({
      captureManager: [null],
      projectManager: [null],
      deliveryManager: [null],
      baLead: [null],
      techLead: [null],
      qaLead: [null],
    });
    this.loadDropdownConfigs();
  }

  titleConfig = {
    title: 'Key Individuals',
    size: 20
  };

  private loadDropdownConfigs() {
    this.dropdownConfigs = this.createProjectService.getDropdownConfigs();
  }

  onSelectionChange(fieldName: string, selection: DropdownOption | DropdownOption[] | null) {
    this.filterForm.get(fieldName)?.setValue(selection);
  }

  getDropdownOptions(type: string): DropdownOption[] | undefined {
    const config = this.dropdownConfigs.find(option => option.id === type);
    return config ? config.options : [];
  }
}
