import {Component, Input} from '@angular/core';
import {TitleConfig} from "../../../../shared/models/title-config.model";

@Component({
  selector: 'app-review-card-text',
  imports: [],
  templateUrl: './review-card-text.component.html',
  styleUrl: './review-card-text.component.scss'
})
export class ReviewCardTextComponent {
  @Input() config: TitleConfig = {
    title: '',
    icon: '',
    iconLeft: '',
    color: '[#0F172A]',
    size: 16,
  };
}
