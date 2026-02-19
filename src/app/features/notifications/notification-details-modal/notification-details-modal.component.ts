import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Notification {
  id: string;
  type: 'assigned' | 'updated' | 'overdue' | 'completed';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

@Component({
  selector: 'app-notification-details',
  imports: [CommonModule],
  templateUrl: './notification-details-modal.component.html',
  styleUrls: ['./notification-details-modal.component.scss']
})
export class NotificationDetailsModalComponent {
  @Input() isVisible = false;
  @Output() close = new EventEmitter<void>();
  @Output() markAllRead = new EventEmitter<void>();

  notifications: Notification[] = [
    {
      id: '1',
      type: 'assigned',
      title: 'Task Assigned:',
      message: 'You\'ve been assigned to the task: "Finalize UI Components." Due by July 28.',
      timestamp: 'Jul 20, 2025, 10:05 am',
      isRead: false
    },
    {
      id: '2',
      type: 'updated',
      title: 'Task Updated:',
      message: 'Client Feedback Integration" task has been updated. Review the changes.',
      timestamp: 'Jul 20, 2025, 10:05 am',
      isRead: false
    },
    {
      id: '3',
      type: 'overdue',
      title: 'Task Overdue:',
      message: 'Reminder: "Create wireframes for HR module" is overdue. Please update status.',
      timestamp: 'Jul 20, 2025, 10:05 am',
      isRead: false
    },
    {
      id: '4',
      type: 'completed',
      title: 'Task Completed:',
      message: 'Well done! The task "Database Optimization" was marked as complete.',
      timestamp: 'Jul 20, 2025, 10:05 am',
      isRead: true
    }
  ];

  get unreadCount(): number {
    return this.notifications.filter(n => !n.isRead).length;
  }

  onClose(): void {
    this.close.emit();
  }

  onMarkAllAsRead(): void {
    this.notifications.forEach(notification => {
      notification.isRead = true;
    });
    this.markAllRead.emit();
  }

  onNotificationClick(notification: Notification): void {
    notification.isRead = true;
    // Handle notification click - navigate to task, etc.
    console.log('Notification clicked:', notification);
  }

  getNotificationIcon(type: string): string {
    switch (type) {
      case 'assigned':
      case 'updated':
      case 'overdue':
      case 'completed':
        return 'bell';
      default:
        return 'bell';
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }
}
