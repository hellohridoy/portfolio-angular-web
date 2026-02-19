import {Component, Input} from '@angular/core';
import {DayBadgeConfig} from "./day-badge-config";

@Component({
  selector: 'app-day-badge-config',
  imports: [],
  templateUrl: './day-badge-config.component.html',
  styleUrl: './day-badge-config.component.scss'
})
export class DayBadgeConfigComponent {
  @Input() day!: DayBadgeConfig; // single day

  // Tailwind classes based on day type
  getDayClasses(day: DayBadgeConfig): string {
    if (day.isHoliday) return 'bg-red-200 text-red-800';
    if (day.isOnLeave) return 'bg-yellow-200 text-yellow-800';
    if (day.isWeekend) return 'bg-gray-200 text-gray-800';
    return 'bg-white text-gray-900';
  }
}
