import { Component, computed, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { Project } from './model/project.model';
import { Member } from './model/member.model';
import { ViewToggleComponent } from '../../shared/components/view-toggle/view-toggle.component';
import { ReusableDropdownComponent } from '../../shared/components/dropdown/dropdown.component';
import { DropdownOption } from '../../shared/models/dropdown-config.model';
import { PrimaryButtonComponent } from '../../shared/components/primary-button/primary-button.component';
import { ReusableTabsComponent } from '../../shared/components/reusable-tabs/reusable-tabs.component';
import { ResourceAllocationService } from './services/resource-allocation.service';
import { AuthTokenService } from '../../core/services/auth-token.service';
import {CurrentUserService} from "../dashboard/services/current-user.service";
import {CurrentUser} from "../dashboard/model/current-user.model";

@Component({
  selector: 'app-resource-allocation',
  standalone: true,
  templateUrl: './resource-allocation.component.html',
  styleUrls: ['./resource-allocation.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    ViewToggleComponent,
    ReusableDropdownComponent,
    PrimaryButtonComponent,
    ReusableTabsComponent
  ]
})
export class ResourceAllocationComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  canAccessTeamView = signal(false);

  currentUserEmail = '';

  selectedView = signal<'individual' | 'team'>('individual');
  selectedTab = signal<string>('resource');
  searchTerm = signal('');

  projects = signal<Project[]>([]);
  members = signal<Member[]>([]);
  isLoadingData = signal<boolean>(true);
  hasNoData = signal<boolean>(false);
  isSaveEnabled = signal<boolean>(false);
  isSaving = signal<boolean>(false);

  currentYear = new Date().getFullYear();
  selectedYear = '2025';
  months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  unitsOptions: DropdownOption[] = [
    { id: 1, label: 'All Units' },
    { id: 2, label: 'Unit A' },
    { id: 3, label: 'Unit B' },
    { id: 4, label: 'Unit C' }
  ];

  projectsOptions: DropdownOption[] = [
    { id: 1, label: 'All Projects' },
    { id: 2, label: 'Project X' },
    { id: 3, label: 'Project Y' },
    { id: 4, label: 'Project Z' }
  ];

  teamLeadsOptions: DropdownOption[] = [
    { id: 1, label: 'All Team Leads' },
    { id: 2, label: 'John Doe' },
    { id: 3, label: 'Jane Smith' },
    { id: 4, label: 'Bob Johnson' }
  ];

  yearOptions: DropdownOption[] = [
    { id: 1, label: '2024' },
    { id: 2, label: '2025' },
    { id: 3, label: '2026' },
    { id: 4, label: '2027' }
  ];

  benchAllocations = computed(() =>
    this.months.map((_, monthIndex) => {
      const totalUsed = this.projects().reduce(
        (sum, p) => sum + (p.allocations[monthIndex] || 0),
        0
      );
      return Math.max(0, 100 - totalUsed);
    })
  );

  filteredProjects = computed(() => {
    const searchTerm = this.searchTerm().toLowerCase();
    if (!searchTerm) return this.projects();

    return this.projects().filter(project =>
      project.name.toLowerCase().includes(searchTerm)
    );
  });

  filteredMembers = computed(() => {
    const searchTerm = this.searchTerm().toLowerCase();
    if (!searchTerm) return this.members();

    return this.members().filter(member =>
      member.name.toLowerCase().includes(searchTerm) ||
      member.role.toLowerCase().includes(searchTerm) ||
      member.employeeId.includes(searchTerm)
    );
  });

  overallAverage = computed(() => {
    const all = [...this.projects(), ...this.members()];
    if (all.length === 0) return 0;

    const totals = all.map(item =>
      item.allocations.reduce((sum, val) => sum + val, 0) / this.months.length
    );

    return Math.round(totals.reduce((a, b) => a + b, 0) / totals.length);
  });

  constructor(
    private resourceAllocationService: ResourceAllocationService,
    private authTokenService: AuthTokenService,
    private currentUserService: CurrentUserService
  ) {}

  ngOnInit(): void {
    this.loadUserData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadUserData(): void {
    const cachedUser = this.currentUserService.getCurrentUser();

    if (cachedUser) {
      this.setUserData(cachedUser);
      this.loadData(); // <-- load only after user is set
    } else {
      const email = this.authTokenService.getUserInfo()?.email;
      if (!email) return;

      this.currentUserService.loadCurrentUser(undefined, email)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (user) => {
            this.setUserData(user);
            this.loadData(); // <-- load here after API returns
          },
          error: () => console.error('Failed to load current user')
        });
    }
  }

  private setUserData(user: CurrentUser): void {
    this.currentUserEmail = user.email;
    this.canAccessTeamView.set(user.reportees && user.reportees.length > 0);

  }


  private loadData(): void {
    this.isLoadingData.set(true);
    this.hasNoData.set(false);

    this.resourceAllocationService
      .getResourceAllocations(this.currentUserEmail)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.projects.set(data.projects);
          this.members.set(data.members);
          this.hasNoData.set(data.projects.length === 0 && data.members.length === 0);
          this.isLoadingData.set(false);
        },
        error: (error) => {
          this.hasNoData.set(true);
          this.isLoadingData.set(false);
        }
      });
  }


  isEditableForIndividual(monthIndex: number): boolean {
    return this.isCurrentMonth(monthIndex);
  }

  isEditableForTeam(monthIndex: number): boolean {
    return this.isCurrentOrFutureMonth(monthIndex);
  }

  isCurrentMonth(monthIndex: number): boolean {
    return this.resourceAllocationService.isCurrentMonth(monthIndex, this.currentYear);
  }



  isCurrentOrFutureMonth(monthIndex: number): boolean {
    return this.resourceAllocationService.isCurrentOrFutureMonth(monthIndex, this.currentYear);
  }



  calculateTotal(obj: { allocations: number[] }): number {
    return obj.allocations.reduce((sum, allocation) => sum + allocation, 0);
  }

  getMemberAverage(member: Member): number {
    const total = member.projects.reduce((sum, project) => {
      return sum + project.allocations.reduce((a, b) => a + b, 0);
    }, 0);

    const monthCount = this.months.length;
    return Math.round(total / monthCount);
  }

  calculateColumnTotal(monthIndex: number): number {
    return this.projects().reduce(
      (sum, project) => sum + (project.allocations[monthIndex] || 0),
      0
    );
  }

  calculateOverallAverage(): number {
    return this.overallAverage();
  }

  updateValue(project: Project, monthIndex: number, event: Event): void {


    const target = event.target as HTMLInputElement;
    const value = parseInt(target.value, 10) || 0;

    project.allocations[monthIndex] = Math.min(Math.max(value, 0), 100);

    this.resourceAllocationService.trackAllocationChange(
      this.currentUserEmail,
      this.currentUserEmail,
      project.id,
      monthIndex,
      this.currentYear,
      project.allocations[monthIndex],
      'Project Manager'
    );

    this.projects.set([...this.projects()]);
    this.updateSaveButtonState();
  }

  updateMemberProjectValue(member: Member, project: any, monthIndex: number, event: Event): void {


    const target = event.target as HTMLInputElement;
    const value = parseInt(target.value, 10) || 0;

    project.allocations[monthIndex] = Math.min(Math.max(value, 0), 100);

    this.resourceAllocationService.trackAllocationChange(
      member.employeeId,
      member.employeeEmail,
      project.id,
      monthIndex,
      this.currentYear,
      project.allocations[monthIndex],
      member.role
    );

    this.members.set([...this.members()]);
    this.updateSaveButtonState();
  }

  private updateSaveButtonState(): void {
    this.isSaveEnabled.set(this.resourceAllocationService.hasPendingChanges());
  }

  updateAllocation(): void {
    if (!this.isSaveEnabled() || this.isSaving()) {
      return;
    }

    this.isSaving.set(true);

    this.resourceAllocationService.saveAllocations(this.members()).subscribe({
      next: (response) => {
        this.isSaving.set(false);
        this.isSaveEnabled.set(false);
        this.loadData();
      },
      error: (error) => {
        this.isSaving.set(false);
      }
    });
  }

  cancelChanges(): void {
    this.resourceAllocationService.clearPendingChanges();
    this.isSaveEnabled.set(false);
    this.loadData();
  }

  getPendingChangesCount(): number {
    return this.resourceAllocationService.getPendingChangesCount();
  }

  memberBenchAllocations(member: Member): number[] {
    return this.months.map((_, monthIndex) => {
      const totalUsed = member.projects.reduce(
        (sum, p) => sum + (p.allocations[monthIndex] || 0), 0
      );
      return Math.max(0, 100 - totalUsed);
    });
  }

  getMemberMonthlyAllocations(member: Member): number[] {
    return this.months.map((_, monthIndex) => {
      return member.projects.reduce((sum, project) => {
        return sum + (project.allocations[monthIndex] || 0);
      }, 0);
    });
  }

  getMemberBenchAverage(member: Member): number {
    const allocations = this.memberBenchAllocations(member);
    const total = allocations.reduce((sum, val) => sum + val, 0);
    return Math.round(total / this.months.length);
  }

  getBenchAverage(benchAllocations: number[]): number {
    const total = benchAllocations.reduce((sum, val) => sum + val, 0);
    return Math.round(total / this.months.length);
  }

  onSearch(): void {
  }

  addException(): void {
  }

  onUnitChange(option: DropdownOption | DropdownOption[] | null): void {
    if (!option) return;
  }

  onProjectChange(option: DropdownOption | DropdownOption[] | null): void {
    if (!option) return;
  }

  onTeamLeadChange(option: DropdownOption | DropdownOption[] | null): void {
    if (!option) return;
  }

  onYearChange(option: DropdownOption | DropdownOption[] | null): void {
    if (!option) return;

    if (Array.isArray(option)) {
      this.selectedYear = option[0]?.label || '2025';
    } else {
      this.selectedYear = option.label;
    }
  }

  toggleMemberExpansion(member: Member): void {
    member.expanded = !member.expanded;
    this.members.set([...this.members()]);
  }
}
