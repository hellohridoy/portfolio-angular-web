import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ApiResponseNotifierService {

  constructor(@Inject(PLATFORM_ID) private platformId: any) {}

  notifyError(error: any): void {
    // Always log to console for debugging
    console.error('🔴 API Error Notification:', error);

    // Only show UI notifications in browser environment
    if (isPlatformBrowser(this.platformId)) {
      // You can implement your preferred UI notification method here
      // For example, using a toast service, snackbar, or custom notification component
      this.showBrowserNotification(error);
    }
  }

  private showBrowserNotification(error: any): void {
    // Example: Using a toast service (you'll need to implement or import one)
    // this.toastService.error(error);

    // Example: Using console.error with emoji for better visibility
    console.error('🚨 User-facing Error:', error);

    // Example: If you want to use browser notifications (requires permission)
    // this.showBrowserNativeNotification(error);
  }

  private showBrowserNativeNotification(message: string): void {
    // Check if browser supports notifications and we have permission
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Application Error', {
        body: message,
        icon: '/assets/icons/error.png'
      });
    }
  }

  notifySuccess(message: string): void {
    console.log('🟢 Success:', message);

    if (isPlatformBrowser(this.platformId)) {
      // this.toastService.success(message);
    }
  }

  notifyWarning(message: string): void {
    console.warn('🟡 Warning:', message);

    if (isPlatformBrowser(this.platformId)) {
      // this.toastService.warning(message);
    }
  }

  notifyInfo(message: string): void {
    console.info('🔵 Info:', message);

    if (isPlatformBrowser(this.platformId)) {
      // this.toastService.info(message);
    }
  }
}
