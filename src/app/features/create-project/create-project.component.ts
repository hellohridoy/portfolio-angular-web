import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../../layout/main-layout/header/header.component';
import { Location, CommonModule, NgOptimizedImage } from '@angular/common';
import { ProjectTypeEnum } from '../../shared/enums/user-role';
import { Router } from '@angular/router';
import { ReusableDropdownComponent } from '../../shared/components/dropdown/dropdown.component';
import { CreateProjectService } from './services/create-project.service';
import { DropdownOption } from '../../shared/models/dropdown-config.model';
import { ProjectCategoryModel } from './models/project-category.model';
import { RadioGroupConfig, RadioOption } from '../../shared/models/radio-group-config.model';
import { RadioGroupComponent } from '../../shared/components/radio-group/radio-group.component';
import {ProjectService} from "../projects/services/project.services";

@Component({
  selector: 'app-create-project',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ReusableDropdownComponent,
    RadioGroupComponent,
    NgOptimizedImage
  ],
  templateUrl: './create-project.component.html',
  styleUrl: './create-project.component.scss',
})
export class CreateProjectComponent implements OnInit {

  selectedProjectType: ProjectTypeEnum | null = null;
  projects: DropdownOption[] = [];
  selectedProjectName: DropdownOption | null = null;
  projectCategories: ProjectCategoryModel[] = [];
  selectedProjectCategory: ProjectCategoryModel | null = null;
  showProjectCategory = false;

  projectTypeOptions: RadioOption<ProjectTypeEnum>[] = [
    {
      id: 1,
      label: ProjectTypeEnum.NEW,
      description: 'New project',
      value: ProjectTypeEnum.NEW
    },
    {
      id: 2,
      label: ProjectTypeEnum.CHANGE_REQUEST,
      description: 'Modify an existing project',
      value: ProjectTypeEnum.CHANGE_REQUEST
    }
  ];

  projectTypeConfig: RadioGroupConfig<ProjectTypeEnum> = {
    name: 'projectType',
    options: this.projectTypeOptions,
    selected: null,
    layout: 'vertical',
    style: {
      borderRadius: '0.75rem',
      borderSize: '1.5px'
    }
  };

  projectCategoryOptions: RadioOption<ProjectCategoryModel>[] = [];
  projectCategoryConfig: RadioGroupConfig<ProjectCategoryModel> = {
    name: 'projectCategory',
    options: [],
    selected: null,
    layout: 'vertical',
    style: {
      borderRadius: '0.75rem',
      borderSize: '1.5px'
    }
  };

  constructor(
    private location: Location,
    private router: Router,
    private createProjectService: CreateProjectService,
    private projectService: ProjectService
  ) {}

  ngOnInit(): void {

    // Load projects from API
    this.projectService.getAllProjects().subscribe(response => {
      this.projects = response.data.map(project => ({
        id: project.id,
        label: project.name,
        value: project
      }));
    });

    // Load categories
    this.createProjectService.getCategories().subscribe(categories => {
      this.projectCategories = categories;
      this.makeProjectCategoryOptions();
    });

    this.makeProjectCategoryOptions(); // fallback
  }

  makeProjectCategoryOptions() {
    this.projectCategoryOptions = this.projectCategories.map(category => ({
      id: category.id,
      label: category.name,
      value: category
    }));

    this.projectCategoryConfig = {
      ...this.projectCategoryConfig,
      options: this.projectCategoryOptions,
      selected: this.selectedProjectCategory?.id ?? null
    };

    this.projectTypeConfig = {
      ...this.projectTypeConfig,
      selected: this.selectedProjectType
    };
  }

  onProjectTypeChange(opt: RadioOption<ProjectTypeEnum> | null) {
    this.selectedProjectType = opt?.value ?? null;

    this.selectedProjectName = null;
    this.selectedProjectCategory = null;

    this.projectTypeConfig = {
      ...this.projectTypeConfig,
      selected: this.selectedProjectType
    };

    this.showProjectCategory = this.selectedProjectType === ProjectTypeEnum.NEW;
  }

  onProjectCategoryChange(opt: RadioOption<ProjectCategoryModel> | null) {
    this.selectedProjectCategory = opt?.value ?? null;

    this.projectCategoryConfig = {
      ...this.projectCategoryConfig,
      selected: this.selectedProjectCategory?.id ?? null
    };
  }

  onProjectSelected(option: DropdownOption | DropdownOption[] | null) {
    this.selectedProjectName = Array.isArray(option) ? option[0] : option;
    this.showProjectCategory = !!this.selectedProjectName;
  }

  goBack() {
    this.location.back();
  }

  showError = false;

  canProceed(): boolean {
    if (!this.selectedProjectType) return false;

    const isNew = this.selectedProjectType === ProjectTypeEnum.NEW;
    const isCR = this.selectedProjectType === ProjectTypeEnum.CHANGE_REQUEST;

    if (isNew) return !!this.selectedProjectCategory;

    if (isCR) {
      return !!this.selectedProjectName && !!this.selectedProjectCategory;
    }

    return false;
  }

  goToFormPage() {
    if (!this.canProceed()) {
      this.showError = true;
      return;
    }

    this.router.navigate(['/create-project/form'], {
      queryParams: { type: this.selectedProjectType }
    });
  }

  protected readonly ProjectTypeEnum = ProjectTypeEnum;
}
