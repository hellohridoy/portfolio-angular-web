import { Component, OnInit } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { TableAction, TableColumn, TableConfiguration } from "../../../../shared/models/table-config.model";
import { ProjectService } from "../../services/project.services";
import { DataTableComponent } from "../../../../shared/components/data-table/data-table.component";
import { TitleComponent } from "../../../../shared/components/title/title.component";
import { ArchiveProjectListItem } from "../../model/project.model";
import { Router } from "@angular/router";

@Component({
  selector: 'app-archived-project',
  imports: [
    FormsModule,
    DataTableComponent,
    TitleComponent
  ],
  templateUrl: './archived-project.component.html',
  styleUrl: './archived-project.component.scss'
})
export class ArchivedProjectComponent implements OnInit {

  searchTerm: string = '';
  selectedCategory: string = 'all';
  archiveProjectListData: ArchiveProjectListItem[] = [];
  filteredProjectData: ArchiveProjectListItem[] = [];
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

  archiveTitleConfig = {
    title: 'Archived Projects',
  };

  activityActions: TableAction[] = [
    { name: 'delete', icon: 'assets/svg/delete.svg', label: 'Delete', type: 'icon' },
  ];

  archiveProjectColumns: TableColumn[] = [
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
      cellClass: 'font-extrabold text-[10px] uppercase text-[#164E63] text-center',
      type: 'pill',
      headerClass: 'text-center font-bold text-sm'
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
      cellClass: 'font-medium text-sm text-end',
      headerClass: 'font-bold text-sm text-end'
    },
    {
      name: 'budget',
      label: 'Budget',
      cellClass: 'font-medium text-sm',
      headerClass: 'font-bold text-sm'
    },
    {
      name: 'progress',
      label: 'Progress',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'font-bold text-sm text-center'
    },
  ];

  // ✅ FIX: Initialize the config with default values
  ArchiveProjectTableConfig: TableConfiguration = {
    columns: this.archiveProjectColumns,
    data: [],
    actionsAlign: 'center',
    rowClickable: true,
    actions: this.activityActions,
    loading: true, // Start with loading state
    emptyMessage: 'Loading...',
    actionHeaderClass: 'mr-5'
  };

  constructor(
    private projectTableService: ProjectService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadArchivedProjects();
  }

  loadArchivedProjects() {
    this.isLoading = true;
    this.setTableConfig(); // ✅ Update table to show loading state

    this.projectTableService.getArchivedProjects().subscribe({
      next: (data) => {
        console.log('Archived projects loaded:', data);
        this.archiveProjectListData = data;
        this.filteredProjectData = data;
        this.isLoading = false;
        this.applyFilters(); // This will update the table with data
      },
      error: (error) => {
        console.error('Error loading archived projects:', error);
        this.archiveProjectListData = [];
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
    let filtered = [...this.archiveProjectListData];

    if (this.selectedCategory && this.selectedCategory !== 'all') {
      filtered = this.projectTableService.filterByCategory(filtered, this.selectedCategory);
    }

    if (this.searchTerm && this.searchTerm.trim() !== '') {
      filtered = this.projectTableService.searchProjects(filtered, this.searchTerm);
    }

    this.filteredProjectData = filtered;
    this.setTableConfig();
  }

  private setTableConfig(): void {
    this.ArchiveProjectTableConfig = {
      columns: this.archiveProjectColumns,
      data: this.filteredProjectData,
      actionsAlign: 'center',
      rowClickable: true,
      actions: this.activityActions,
      loading: this.isLoading, // ✅ This now properly reflects the loading state
      emptyMessage: this.isLoading ? 'Loading...' : 'No archived projects found',
      actionHeaderClass: 'mr-5'
    };
  }

  onRowClick(project: ArchiveProjectListItem) {
    console.log('Clicked Archived Project:', project);
    this.router.navigate(
      ['/projects', 'app-project-cr-table-view'],
      { state: { projectId: project.id, projectName: project.projectName } }
    );
  }
}
