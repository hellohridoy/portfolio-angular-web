import { Component, EventEmitter, HostListener, inject, Inject, OnInit, Output, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, NgClass, NgOptimizedImage } from "@angular/common";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { PrimaryButtonComponent } from "../../../shared/components/primary-button/primary-button.component";
import { ModalConfig } from "../../../shared/components/modal/models/reusable-modal.model";
import { WorkLogsModalComponent } from "./work-log-modals/work-log-modals.component";
import {
  LogOutModalComponent
} from "../../../features/create-project/components/team-assignment/log-out-modal/log-out-modal.component";
import Keycloak from 'keycloak-js';
import {WorkLogUpdateService} from "./work-log-modals/service/work-log-update.service";
import {AddWorkLogModalComponent} from "./add-work-log-modal/add-work-log-modal.component";

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterLink,
    RouterLinkActive,
    NgClass,
    PrimaryButtonComponent,
    LogOutModalComponent,
    NgOptimizedImage,
    AddWorkLogModalComponent,
  ],
  templateUrl: './sidebar.component.html',
  standalone: true,
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {
  collapsed = false;
  showLogoutModal = false;
  isMobile = false;
  showWorkLogModal = false;
  @Output() sidebarToggle = new EventEmitter();
  private readonly keycloak = inject(Keycloak);

  workLogModalConfig: ModalConfig = {
    show: false,
    title: 'Work Logs',
    showActionButton: false,
    actionLabel: 'Add Work Log'
  };

  workLogData = {
    date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    logsRecorded: '0 logs recorded',
    totalLogged: '0h 0m',
    sections: []
  };

  navItems = [
    { label: 'Home', route: '/dashboard', icon: 'assets/svg/home.svg' },
    { label: 'Resource Allocation', route: '/resource-allocation', icon: 'assets/svg/resource.svg' },
    { label: 'Work Logs', route: '/work-logs', icon: 'assets/svg/time-fill.svg' },
    { label: 'Approvals', route: '/approval', icon: 'assets/svg/approval.svg' },
    { label: 'Projects', route: '/projects', icon: 'assets/svg/project_icon.svg' },
  ]

  activeRoute: string;

  constructor(
    public router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    private workLogUpdateService: WorkLogUpdateService // Inject the service
  ) {
    this.activeRoute = this.router.url;
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScreenSize();
    } else {
      this.collapsed = true;
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScreenSize();
    }
  }

  private checkScreenSize() {
    if (isPlatformBrowser(this.platformId) && typeof window !== 'undefined') {
      this.isMobile = window.innerWidth < 768;
      if (this.isMobile && !this.collapsed) {
        this.collapsed = true;
        this.sidebarToggle.emit(this.collapsed);
      }
    }
  }

  toggleCollapse(): void {
    this.collapsed = !this.collapsed;
    this.sidebarToggle.emit(this.collapsed);
  }

  addWorkLog(): void {
    console.log('🟢 Opening work log modal from sidebar');
    this.showWorkLogModal = true;
    this.workLogModalConfig = {
      ...this.workLogModalConfig,
      show: true
    };
  }

  onWorkLogModalClose(): void {
    console.log('🟢 Closing work log modal from sidebar');
    this.showWorkLogModal = false;
    this.workLogModalConfig = {
      ...this.workLogModalConfig,
      show: false
    };
  }

  onAddWorkLog(event: any): void {
    console.log('🔵 Sidebar: Work log added event received', event);
    this.showWorkLogModal = false;
    this.workLogModalConfig = {
      ...this.workLogModalConfig,
      show: false
    };

    // Notify all components that a work log was added
    this.workLogUpdateService.notifyWorkLogAdded(event);
  }

  confirmLogout(): void {
    if (typeof window !== 'undefined') {
      this.showLogoutModal = false;
      localStorage.clear();
      sessionStorage.clear();
    }
    this.keycloak.logout();
  }
}
