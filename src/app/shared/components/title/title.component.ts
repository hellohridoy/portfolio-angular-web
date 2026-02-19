import {Component, EventEmitter, Input, Output} from '@angular/core';
import {TitleConfig} from "../../models/title-config.model";

@Component({
  selector: 'app-title',
  imports: [],
  templateUrl: './title.component.html',
  styleUrl: './title.component.scss'
})
export class TitleComponent {
  @Input() config: TitleConfig = {
    title: '',
    icon: '',
    iconLeft: '',
    color: '[#1C1A26]',
    size: 16,
  };

  @Output() iconClick = new EventEmitter<void>();

  onIconClick() {
    this.iconClick.emit();
  }
}
