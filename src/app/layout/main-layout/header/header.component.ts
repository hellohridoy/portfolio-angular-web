import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AuthTokenService } from '../../../core/services/auth-token.service';
import {CurrentUser} from "../../../features/dashboard/model/current-user.model";
import {CurrentUserService} from "../../../features/dashboard/services/current-user.service";
import {NgOptimizedImage} from "@angular/common";
import {
  NotificationDetailsModalComponent
} from "../../../features/notifications/notification-details-modal/notification-details-modal.component";

@Component({
  selector: 'app-header',
  imports: [
    NgOptimizedImage,
    NotificationDetailsModalComponent
  ],
  templateUrl: './header.component.html',
  standalone: true,
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, OnDestroy {

  user: CurrentUser | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private currentUserService: CurrentUserService,
    private authTokenService: AuthTokenService
  ) {}

  ngOnInit(): void {
    this.loadUserFromApi();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

 private loadUserFromApi(): void {
    const tokenInfo = this.authTokenService.getUserInfo();

    if (!tokenInfo?.email) {
      return;
    }

    this.currentUserService
      .loadCurrentUser(undefined, tokenInfo.email)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: user => {
          this.user = user;
        },
        error: err => {
        }
      });
  }

  get userName(): string {
    return this.user?.full_name || 'Guest User';
  }

  get userRole(): string {
    return this.user?.designation_name || '';
  }

  get department(): string {
    return this.user?.department_name || '-';
  }

  onProfileClick() {
    console.log('Profile clicked');
  }
  showNotificationPanel = false;

  onNotificationIconClick(): void {
    this.showNotificationPanel = !this.showNotificationPanel;
  }
}
