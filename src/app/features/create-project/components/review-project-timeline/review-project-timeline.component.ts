import {Component, Input} from '@angular/core';
import {ReviewCardTextComponent} from "../review-card-text/review-card-text.component";
import {TitleComponent} from "../../../../shared/components/title/title.component";

@Component({
  selector: 'app-review-project-timeline',
    imports: [
        ReviewCardTextComponent,
        TitleComponent
    ],
  templateUrl: './review-project-timeline.component.html',
  styleUrl: './review-project-timeline.component.scss'
})
export class ReviewProjectTimelineComponent {
  @Input() config!: { label: { title: string; color: string; size: number }, value: { title: string } }[];

}
