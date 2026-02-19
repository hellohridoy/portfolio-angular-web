import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import {TabConfig} from "../../models/tab.model";

@Component({
  selector: 'app-reusable-tabs',
  standalone: true,
  imports: [ NgClass],
  templateUrl: './reusable-tabs.component.html',
  styleUrls: ['./reusable-tabs.component.scss']
})
export class ReusableTabsComponent {
  @Input() tabs: TabConfig[] = [];
  @Input() selected: string = '';
  @Output() tabChange = new EventEmitter<string>();

  selectTab(value: string) {
    this.tabChange.emit(value);
  }
}
