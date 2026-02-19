import {Component, signal, OnInit, OnDestroy, Input, SimpleChanges, OnChanges, computed} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { ResourceService } from "../../../services/resource.service";
import { Resource } from "../../../model/resource.model";
import {CurrentUserService} from "../../../services/current-user.service";

@Component({
  selector: 'app-resource-overview',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './resource-overview.component.html',
  styleUrls: ['./resource-overview.component.scss']
})
export class ResourceOverviewComponent implements OnInit, OnDestroy, OnChanges {
  private destroy$ = new Subject<void>();
  @Input() reporteesCount: number = 0;
  searchTerm = signal('');
  resources: Resource[] = [];
  flattenedResources = signal<Resource[]>([]);

  // Add loading and error states
  isLoading = false;
  errorMessage = '';
  @Input() capacityDistributionData: any[] = [];

  // Current user information
  userEmail = signal<string>('');
  userName = signal<string>('');
  userRole = signal<string>('');

  constructor(
    private router: Router,
    private resourceService: ResourceService,
    private currentUserService: CurrentUserService
  ) {
    this.updateFlattenedResources();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['capacityDistributionData'] && !changes['capacityDistributionData'].firstChange) {
      console.group('🔄 Input Change Detected: capacityDistributionData');
      console.log('📊 New capacityDistributionData received:', this.capacityDistributionData);
      console.groupEnd();

      if (this.capacityDistributionData?.length > 0) {
        this.mergeCapacityDistribution();
      }
    }
  }

  ngOnInit() {
    this.loadUserData();
    this.loadResources();

    if (this.capacityDistributionData?.length > 0) {
      this.mergeCapacityDistribution();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadUserData(): void {
    this.currentUserService.currentUser$
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        if (user) {
          this.userEmail.set(user.email);
          this.userName.set(user.full_name);
          this.userRole.set(user.designation_name);
        }
      });
  }

  private mergeCapacityDistribution(): void {
    if (!this.capacityDistributionData?.length) {
      console.warn('⚠️ No capacity distribution data provided to ResourceOverview.');
      return;
    }

    const distributionMap = new Map<string, any>();
    this.capacityDistributionData.forEach((item) => {
      const emailKey = item.email?.trim().toLowerCase();
      const pinKey = item.pin?.toString().trim().toLowerCase();

      if (emailKey) distributionMap.set(emailKey, item);
      if (pinKey) distributionMap.set(pinKey, item);
    });


    const assignData = (resource: Resource) => {
      const keyEmail = resource.email?.trim().toLowerCase();
      const keyPin = resource.pin?.toString().trim().toLowerCase();

      const matchByEmail = keyEmail ? distributionMap.get(keyEmail) : null;
      const matchByPin = keyPin ? distributionMap.get(keyPin) : null;

      let matched = null;

      if (matchByEmail) {
        matched = matchByEmail;

      } else if (matchByPin) {
        matched = matchByPin;

      }
      if (matched) {
        resource.allocation = matched.allocation ?? null;
        resource.assignedProject = matched.assignedProject ?? null;
        resource.logged = matched.logged ?? null;
        resource.planned = matched.planned ?? null;
        resource.utilization = matched.utilization ?? null;
      }

      if (resource.children?.length) {
        resource.children.forEach(assignData);
      }
    };
    this.resources.forEach(assignData);
  }

  loadResources(email?: string): void {
    this.isLoading = true;
    this.errorMessage = '';

    const emailToUse = email || this.userEmail();

    if (!emailToUse) {
      this.errorMessage = 'User email not available. Please log in again.';
      this.isLoading = false;
      return;
    }

    this.resourceService.getResources(emailToUse).subscribe({
      next: (res) => {
        this.resources = res;

        this.mergeCapacityDistribution();
        this.updateFlattenedResources();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading resources:', error);
        this.errorMessage = 'Failed to load resources. Please try again.';
        this.isLoading = false;
      }
    });
  }

  getCurrentUserDisplayInfo(): { email: string; name: string; role: string } {
    return {
      email: this.userEmail(),
      name: this.userName() || 'User',
      role: this.userRole() || 'Team Member'
    };
  }

  navigateToUserDashboard(resource: Resource, event?: Event): void {
    if (event) event.stopPropagation();

    if (!resource.email) {
      console.warn('⚠️ No email found for selected resource');
      return;
    }

    this.router.navigate(['/individual-profile', resource.id], {
      queryParams: {
        email: resource.email
      }
    });
  }

  updateFlattenedResources(): void {
    const flattened: Resource[] = [];
    const addVisible = (nodes: Resource[]) => {
      for (const node of nodes) {
        flattened.push(node);
        if (node.expanded && node.children?.length > 0) addVisible(node.children);
      }
    };
    addVisible(this.resources);
    this.flattenedResources.set(flattened);
  }

  filteredResources = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const resources = this.flattenedResources();
    console.log('🔍 Filtering resources with search:', search, 'Count:', resources.length);

    if (!search) return resources;

    return resources.filter(resource =>
      (resource.name?.toLowerCase().includes(search)) ||
      (resource.role?.toLowerCase().includes(search)) ||
      (resource.assignedProject?.toLowerCase().includes(search)) ||
      (resource.logged?.toLowerCase().includes(search)) ||
      (resource.planned?.toLowerCase().includes(search))
    );
  });

  toggleExpand(resource: Resource): void {
    resource.expanded = !resource.expanded;
    if (!resource.expanded) this.recursivelyCollapse(resource);
    this.updateFlattenedResources();
  }

  private recursivelyCollapse(resource: Resource): void {
    if (!resource.children?.length) return;
    for (const child of resource.children) {
      child.expanded = false;
      this.recursivelyCollapse(child);
    }
  }

  hasNextSibling(resource: Resource): boolean {
    if (!resource.parentId) return false;
    const flatList = this.flattenedResources();
    const currentIndex = flatList.findIndex(r => r.id === resource.id);
    for (let i = currentIndex + 1; i < flatList.length; i++) {
      const next = flatList[i];
      if (next.level < resource.level) return false;
      if (next.level === resource.level && next.parentId === resource.parentId) return true;
    }
    return false;
  }

  /**
   * Get array of indices for parent level vertical lines (for level 4+)
   * Returns [0, 1, 2, ...] up to level-1
   */
  getParentLevelsArray(level: number): number[] {
    const levels: number[] = [];
    for (let i = 0; i < level - 1; i++) {
      levels.push(i);
    }
    return levels;
  }

  /**
   * Get array of parent level indices for rendering vertical lines
   * Used to draw connecting lines for deeply nested items
   */
  getParentLevels(resource: Resource): number[] {
    const levels: number[] = [];
    if (resource.level <= 1) return levels;

    // For each parent level, check if there are more siblings at that level
    for (let i = 0; i < resource.level - 1; i++) {
      const flatList = this.flattenedResources();
      const currentIndex = flatList.findIndex(r => r.id === resource.id);

      // Look backwards to find the ancestor at level i
      let ancestorFound = false;
      for (let j = currentIndex - 1; j >= 0; j--) {
        const ancestor = flatList[j];
        if (ancestor.level === i + 1) {
          // Check if this ancestor has next siblings
          if (this.hasNextSibling(ancestor)) {
            levels.push(i);
          }
          ancestorFound = true;
          break;
        }
      }
    }

    return levels;
  }

  getAverageUtilization(): number {
    const resources = this.flattenedResources();
    if (resources.length === 0) return 0;
    const totalUtilization = resources.reduce(
      (sum, r) => sum + (r.utilization ?? 0), 0
    );
    return Math.round(totalUtilization / resources.length);
  }

  exportToCSV() {
    const userInfo = this.getCurrentUserDisplayInfo();
    const headers = ['Name', 'Role', 'Allocation', 'Assigned Project', 'Logged', 'Planned', 'Utilization'];

    const csvContent = [
      `Generated by: ${userInfo.name} (${userInfo.email})`,
      `Generated on: ${new Date().toLocaleString()}`,
      headers.join(','),
      ...this.filteredResources().map(resource => [
        `"${resource.name}"`,
        `"${resource.role}"`,
        `${resource.allocation ?? '-'}%`,
        `"${resource.assignedProject ?? '-'}"`,
        `"${resource.logged ?? '-'}"`,
        `"${resource.planned ?? '-'}"`,
        `${resource.utilization ?? '-'}%`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `resource-overview-${userInfo.name}-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  expandAll() {
    const expandRecursively = (resources: Resource[]) => {
      resources.forEach(resource => {
        if (resource.hasChildren) {
          resource.expanded = true;
          if (resource.children) expandRecursively(resource.children);
        }
      });
    };
    expandRecursively(this.resources);
    this.updateFlattenedResources();
  }

  isAllExpanded(): boolean {
    const expandableResources = this.filteredResources().filter(resource => resource.hasChildren);
    return expandableResources.length > 0 && expandableResources.every(resource => resource.expanded);
  }

  isAllCollapsed(): boolean {
    const expandableResources = this.filteredResources().filter(resource => resource.hasChildren);
    return expandableResources.length === 0 || expandableResources.every(resource => !resource.expanded);
  }

  collapseAll() {
    const collapseRecursively = (resources: Resource[]) => {
      resources.forEach(resource => {
        resource.expanded = false;
        if (resource.children) collapseRecursively(resource.children);
      });
    };
    collapseRecursively(this.resources);
    this.updateFlattenedResources();
  }

  getValueOrDash(value: any, suffix: string = ''): string {
    if (value === null || value === undefined || value === '') return '-';
    return `${value}${suffix}`;
  }
}
