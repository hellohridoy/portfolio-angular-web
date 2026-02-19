import { Component, OnInit } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { DataTableComponent } from "../../../../shared/components/data-table/data-table.component";
import { TitleComponent } from "../../../../shared/components/title/title.component";
import { TableColumn, TableConfiguration } from "../../../../shared/models/table-config.model";
import { ProjectService } from "../../services/project.services";
import { CrmProjectListItem } from "../../model/project.model";
import { Router } from "@angular/router";

@Component({
  selector: 'app-lead-from-crm',
  imports: [
    FormsModule,
    DataTableComponent,
    TitleComponent
  ],
  templateUrl: './lead-from-crm.component.html',
  styleUrl: './lead-from-crm.component.scss'
})
export class LeadFromCrmComponent implements OnInit {

  searchTerm: string = '';
  crmProjectListData: CrmProjectListItem[] = [];
  filteredProjectData: CrmProjectListItem[] = [];
  isLoading: boolean = false;

  crmTitleConfig = {
    title: 'Lead from CRM',
  };

  crmProjectColumns: TableColumn[] = [
    { name: 'opportunity', label: 'Opportunity', cellClass: 'text-[#4338CA] font-bold text-sm', headerClass: 'font-bold text-sm'},
    { name: 'assignee', label: 'Assignee', type: 'pill', cellClass: 'font-extrabold text-[10px] uppercase text-[#1A2E05] text-center', headerClass: 'font-bold text-sm text-center'},
    { name: 'customerName', label: 'Customer Name', cellClass: 'font-medium text-sm', headerClass: 'font-bold text-sm' },
    { name: 'captureManager', label: 'Capture Manager', cellClass: 'font-medium text-sm', headerClass: 'font-bold text-sm'},
    { name: 'tcv', label: 'TCV', cellClass: 'font-medium text-sm text-center', headerClass: 'font-bold text-sm text-center'},
    { name: 'pipelineStatus', label: 'Pipeline Status', type: 'pill', cellClass: 'font-extrabold text-[10px] uppercase text-[#1A2E05] text-center', headerClass: 'font-bold text-sm text-center'},
    { name: 'pwin', label: 'pWIN', cellClass: 'font-medium text-sm text-center', headerClass: 'font-bold text-sm text-center'},
    { name: 'engagementLevel', label: 'Engagement Level', type: 'pill', cellClass: 'font-extrabold text-[10px] uppercase text-[#1A2E05] text-center', headerClass: 'font-bold text-sm text-center'},
    { name: 'estStartDate', label: 'Est. Start Date', cellClass: 'font-medium text-sm text-center', headerClass: 'font-bold text-sm text-center'},
  ];

  // ✅ FIX: Initialize the config with default values
  crmProjectTableConfig: TableConfiguration = {
    columns: this.crmProjectColumns,
    data: [],
    actionsAlign: 'center',
    rowClickable: true,
    actions: [],
    loading: true, // Start with loading state
    emptyMessage: 'Loading...',
    actionHeaderClass: 'mr-5'
  };

  constructor(
    private projectTableService: ProjectService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCrmProjects();
  }

  loadCrmProjects() {
    this.isLoading = true;
    this.setTableConfig(); // ✅ Update table to show loading state

    this.projectTableService.getCrmProjects().subscribe({
      next: (data) => {
        console.log('CRM projects loaded:', data);
        this.crmProjectListData = data;
        this.filteredProjectData = data;
        this.isLoading = false;
        this.applyFilters(); // This will update the table with data
      },
      error: (error) => {
        console.error('Error loading CRM projects:', error);
        this.crmProjectListData = [];
        this.filteredProjectData = [];
        this.isLoading = false;
        this.setTableConfig(); // Update table to show error/empty state
      }
    });
  }

  onSearch(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = [...this.crmProjectListData];

    if (this.searchTerm && this.searchTerm.trim() !== '') {
      filtered = this.projectTableService.searchProjects(filtered, this.searchTerm);
    }

    this.filteredProjectData = filtered;
    this.setTableConfig();
  }

  private setTableConfig(): void {
    this.crmProjectTableConfig = {
      columns: this.crmProjectColumns,
      data: this.filteredProjectData,
      actionsAlign: 'center',
      rowClickable: true,
      actions: [],
      loading: this.isLoading, // ✅ This now properly reflects the loading state
      emptyMessage: this.isLoading ? 'Loading...' : 'No CRM leads available',
      actionHeaderClass: 'mr-5',
    };
  }

  onRowClick(project: CrmProjectListItem) {
    console.log('Clicked CRM Project:', project);
    this.router.navigate(
      ['/projects', 'app-project-cr-table-view'],
      { state: { projectId: project.id, projectName: project.opportunity } }
    );
  }
}
