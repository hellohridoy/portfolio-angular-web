import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnInit,
  OnChanges,
  SimpleChanges,
  HostListener,
  inject
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { map } from 'rxjs';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { WorkLogCategory, WorkLogPayload } from '../work-log-modals/models/work-log.models';
import { WorkLogType } from "../../../../shared/enumeration/work-log-type.enum";
import { ApiService } from '../../../../core/services/api.service';
import { ModalConfig } from '../../../../shared/components/modal/models/reusable-modal.model';
import { AllUrls } from "../../../../api/all_urls";
import { WorkLogService } from "../work-log-modals/service/work-log.service";
import { Project, ProjectApiResponse } from "../../../../features/projects/model/project.model";
import { AuthTokenService } from "../../../../core/services/auth-token.service";
import { CurrentUserService } from "../../../../features/dashboard/services/current-user.service";
import { WorkLogUpdateService } from "../work-log-modals/service/work-log-update.service";

@Component({
  selector: 'app-add-work-log-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ModalComponent
  ],
  templateUrl: './add-work-log-modal.component.html',
  styleUrls: ['./add-work-log-modal.component.scss']
})
export class AddWorkLogModalComponent implements OnInit, OnChanges {
  @Input() show: boolean = false;
  @Output() onClose = new EventEmitter<void>();
  @Output() onWorkLogAdded = new EventEmitter<any>();
  authorId: string = '';
  authorEmail: string = '';
  authorDisplay: string = '';

  workLogForm!: FormGroup;

  modalConfig: ModalConfig = {
    show: false,
    title: 'Work Logs',
    showActionButton: false
  };

  projects: Project[] = [];
  workLogCategories: WorkLogCategory[] = [];

  filteredProjects: Project[] = [];
  filteredWorkLogCategories: WorkLogCategory[] = [];

  projectSearchTerm: string = '';
  workLogCategorySearchTerm: string = '';

  selectedProject: Project | null = null;
  selectedWorkLogCategory: WorkLogCategory | null = null;

  showProjectDropdown: boolean = false;
  showWorkLogCategoryDropdown: boolean = false;

  isLoadingProjects = false;
  isLoadingWorkLogCategories = false;

  // Inject the WorkLogUpdateService
  private workLogUpdateService = inject(WorkLogUpdateService);

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private workLogService: WorkLogService,
    private authTokenService: AuthTokenService,
    private currentUserService: CurrentUserService
  ) { }

  // Custom validator for positive numbers
  private positiveNumberValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;

    if (value === null || value === undefined || value === '') {
      return null; // Let required validator handle empty values
    }

    const numValue = parseFloat(value);

    if (isNaN(numValue)) {
      return { invalidNumber: true };
    }

    if (numValue <= 0) {
      return { notPositive: true };
    }

    return null;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.relative')) {
      this.showProjectDropdown = false;
      this.showWorkLogCategoryDropdown = false;
    }
  }

  ngOnInit() {
    this.initializeForm();
    this.loadWorkLogCategories();
    this.loadProjects();
    this.updateModalConfig();

    const userInfo = this.authTokenService.getUserInfo();

    if (userInfo?.email) {
      this.authorEmail = userInfo.email;

      this.currentUserService.loadCurrentUser(undefined, userInfo.email)
        .subscribe({
          next: (user) => {
            this.authorId = user.id?.toString() || '';
            this.authorDisplay = user.full_name || '';
          }
        });
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['show']) {
      this.updateModalConfig();
      if (this.show) {
        this.resetForm();
      }
    }
  }

  private updateModalConfig() {
    this.modalConfig.show = this.show;
  }

  private loadWorkLogCategories() {
    this.isLoadingWorkLogCategories = true;

    this.apiService.get<any>(AllUrls.getWorkLogCategoriesUrl()).pipe(
      map(response => response.data.map((cat: any) => ({
        id: cat.id,
        name: cat.name,
        description: cat.description
      })))
    ).subscribe({
      next: (categories: WorkLogCategory[]) => {
        this.workLogCategories = categories;
        this.filteredWorkLogCategories = categories;
        this.isLoadingWorkLogCategories = false;
      },
      error: (error: any) => {
        this.isLoadingWorkLogCategories = false;
        this.workLogCategories = [];
        this.filteredWorkLogCategories = [];
      }
    });
  }

  private loadProjects() {
    this.isLoadingProjects = true;

    this.apiService.get<ProjectApiResponse>(AllUrls.getProjectsUrl())
      .subscribe({
        next: (response) => {
          this.projects = response.data ?? [];
          this.filteredProjects = this.projects;
          this.isLoadingProjects = false;
        },
        error: () => {
          this.isLoadingProjects = false;
          this.projects = [];
          this.filteredProjects = [];
        }
      });
  }

  filterProjects() {
    const searchTerm = this.projectSearchTerm.toLowerCase().trim();

    if (!searchTerm) {
      this.filteredProjects = this.projects;
      this.showProjectDropdown = true;
      return;
    }

    this.filteredProjects = this.projects.filter(project =>
      (project.jira_project_name || project.name).toLowerCase().includes(searchTerm) ||
      project.jira_project_key?.toLowerCase().includes(searchTerm)
    );

    this.showProjectDropdown = true;
  }

  filterWorkLogCategories() {
    const searchTerm = this.workLogCategorySearchTerm.toLowerCase().trim();

    if (!searchTerm) {
      this.filteredWorkLogCategories = this.workLogCategories;
      this.showWorkLogCategoryDropdown = true;
      return;
    }

    this.filteredWorkLogCategories = this.workLogCategories.filter(category =>
      category.name.toLowerCase().includes(searchTerm)
    );

    this.showWorkLogCategoryDropdown = true;
  }

  selectProject(project: Project) {
    this.selectedProject = project;
    this.projectSearchTerm = '';
    this.workLogForm.patchValue({ project: project.jira_project_id });
    this.showProjectDropdown = false;
    this.filteredProjects = this.projects;
  }

  selectWorkLogCategory(category: WorkLogCategory) {
    this.selectedWorkLogCategory = category;
    this.workLogCategorySearchTerm = '';
    this.workLogForm.patchValue({ workLogCategory: category.id });
    this.showWorkLogCategoryDropdown = false;
    this.filteredWorkLogCategories = this.workLogCategories;
  }

  removeProject() {
    this.selectedProject = null;
    this.workLogForm.patchValue({ project: '' });
  }

  removeWorkLogCategory() {
    this.selectedWorkLogCategory = null;
    this.workLogForm.patchValue({ workLogCategory: null });
  }

  private initializeForm() {
    this.workLogForm = this.fb.group({
      date: ['', Validators.required],
      timeSpent: ['', [Validators.required, this.positiveNumberValidator.bind(this)]],
      project: ['', Validators.required],
      workLogCategory: [null, Validators.required],
      description: ['', Validators.required],
      issueId: [''] // Optional field
    });
  }

  private resetForm() {
    this.workLogForm.reset();
    this.selectedProject = null;
    this.selectedWorkLogCategory = null;
    this.projectSearchTerm = '';
    this.workLogCategorySearchTerm = '';
    this.filteredProjects = this.projects;
    this.filteredWorkLogCategories = this.workLogCategories;
  }

  handleClose() {
    this.resetForm();
    this.onClose.emit();
  }

  handleSubmit() {
    if (this.workLogForm.invalid) {
      this.markFormGroupTouched(this.workLogForm);
      return;
    }

    const v = this.workLogForm.value;

    const payload: WorkLogPayload = {
      author_id: this.authorId,
      author_email: this.authorEmail,
      author_display: this.authorDisplay,
      started: v.date,
      time_spent_minutes: v.timeSpent.toString(),
      project_id: v.project.toString(),
      work_category_id: v.workLogCategory.toString(),
      description: v.description,
      issue_id: v.issueId || "",
      work_log_type: WorkLogType.GENERAL
    };

    console.log("🟡 AddWorkLogModalComponent: Submitting work log payload:", JSON.stringify(payload, null, 2));

    this.workLogService.createWorkLog(payload).subscribe({
      next: (response) => {
        console.log("🟢 AddWorkLogModalComponent: Work log created successfully:", response);
        console.log("🟢 AddWorkLogModalComponent: Emitting onWorkLogAdded event with data:", response);

        // Emit the event to parent component
        this.onWorkLogAdded.emit(response);

        // ALSO notify the shared service for cross-component communication
        console.log("🟢 AddWorkLogModalComponent: Notifying shared service about work log addition");
        this.workLogUpdateService.notifyWorkLogAdded(response);

        console.log("🟢 AddWorkLogModalComponent: Events emitted, resetting form and closing");
        this.resetForm();
        this.handleClose();
      },
      error: (error) => {
        console.error("🔴 AddWorkLogModalComponent: Error creating work log:", error);
      }
    });
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.workLogForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.workLogForm.get(fieldName);

    if (field?.hasError('required')) {
      return `${this.getFieldLabel(fieldName)} is required`;
    }

    if (field?.hasError('notPositive')) {
      return `${this.getFieldLabel(fieldName)} must be greater than 0`;
    }

    if (field?.hasError('invalidNumber')) {
      return `${this.getFieldLabel(fieldName)} must be a valid number`;
    }

    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      date: 'Date',
      timeSpent: 'Time Spent (minutes)',
      project: 'Project',
      workLogCategory: 'Work Log Category',
      description: 'Work Description',
      issueId: 'Issue ID'
    };
    return labels[fieldName] || fieldName;
  }

  get isFormValid(): boolean {
    return this.workLogForm.valid;
  }

  // Add these methods to your component class

  onProjectSearchFocus() {
    this.showProjectDropdown = true;
    this.filterProjects();
  }

  onWorkLogCategorySearchFocus() {
    this.showWorkLogCategoryDropdown = true;
    this.filterWorkLogCategories();
  }
}
