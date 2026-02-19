import { Component, OnInit } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { TableColumn, TableConfiguration } from "../../../../shared/models/table-config.model";
import { ActiveProjectListItem } from "../../model/project.model";
import { ProjectService } from "../../services/project.services";
import { DataTableComponent } from "../../../../shared/components/data-table/data-table.component";
import { TitleComponent } from "../../../../shared/components/title/title.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-active-project',
  imports: [
    FormsModule,
    DataTableComponent,
    TitleComponent
  ],
  templateUrl: './active-project.component.html',
  styleUrl: './active-project.component.scss'
})
export class ActiveProjectComponent implements OnInit {

  searchTerm: string = '';
  selectedCategory: string = 'all';
  activeProjectListData: ActiveProjectListItem[] = [];
  filteredProjectData: ActiveProjectListItem[] = [];
  isLoading: boolean = false;

  categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'development', label: 'Development' },
    { value: 'amc', label: 'AMC' },
    { value: 'support', label: 'Support' },
    { value: 'infrastructure', label: 'Infrastructure' },
    { value: 'recruitment', label: 'Recruitment' },
    { value: 'admin', label: 'Admin' }
  ];

  activeTitleConfig = {
    title: 'Active Projects',
  };

  activeProjectColumns: TableColumn[] = [
    {
      name: 'projectName',
      label: 'Project Name',
      cellClass: 'text-[#4338CA] font-bold text-sm pl-5',
      headerClass: 'font-bold text-sm pl-5'
    },
    {
      name: 'client',
      label: 'Client',
      cellClass: 'font-medium text-sm',
      headerClass: 'font-bold text-sm'
    },
    {
      name: 'category',
      label: 'Category',
      cellClass: 'font-extrabold text-[10px] uppercase text-[#164E63]',
      type: 'pill',
      headerClass: 'font-bold text-sm'
    },
    {
      name: 'manager',
      label: 'Manager',
      cellClass: 'font-medium text-sm',
      headerClass: 'font-bold text-sm'
    },
    {
      name: 'timeline',
      label: 'Timeline',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'font-bold text-sm text-center'
    },
    {
      name: 'budget',
      label: 'Budget',
      cellClass: 'font-medium text-sm text-end',
      headerClass: 'font-bold text-sm text-end'
    },
    {
      name: 'contracts',
      label: 'Contracts/CR',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'font-bold text-sm text-center'
    },
  ];

  // ✅ FIX: Initialize the config with default values
  ActiveProjectTableConfig: TableConfiguration = {
    columns: this.activeProjectColumns,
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
    this.loadActiveProjects();
  }

  loadActiveProjects() {
    this.isLoading = true;
    this.setTableConfig(); // ✅ Update table to show loading state

    this.projectTableService.getActiveProjects().subscribe({
      next: (data) => {
        console.log('Active projects loaded:', data);
        this.activeProjectListData = data;
        this.filteredProjectData = data;
        this.isLoading = false;
        this.applyFilters(); // This will update the table with data
      },
      error: (error) => {
        console.error('Error loading active projects:', error);
        this.activeProjectListData = [];
        this.filteredProjectData = [];
        this.isLoading = false;
        this.setTableConfig(); // Update table to show error/empty state
      }
    });
  }

  onSearch(): void {
    this.applyFilters();
  }

  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = [...this.activeProjectListData];

    // Apply category filter
    if (this.selectedCategory && this.selectedCategory !== 'all') {
      filtered = this.projectTableService.filterByCategory(filtered, this.selectedCategory);
    }

    // Apply search filter
    if (this.searchTerm && this.searchTerm.trim() !== '') {
      filtered = this.projectTableService.searchProjects(filtered, this.searchTerm);
    }

    this.filteredProjectData = filtered;
    this.setTableConfig();
  }

  private setTableConfig(): void {
    this.ActiveProjectTableConfig = {
      columns: this.activeProjectColumns,
      data: this.filteredProjectData,
      actionsAlign: 'center',
      rowClickable: true,
      actions: [],
      loading: this.isLoading, // ✅ This now properly reflects the loading state
      emptyMessage: this.isLoading ? 'Loading...' : 'No active projects found',
      actionHeaderClass: 'mr-5'
    };
  }

  onRowClick(project: ActiveProjectListItem) {
    console.log('Clicked Project Row:', project);
    this.router.navigate(
      ['/projects', 'app-project-cr-table-view'],
      { state: { projectId: project.id, projectName: project.projectName } }
    );
  }
}
