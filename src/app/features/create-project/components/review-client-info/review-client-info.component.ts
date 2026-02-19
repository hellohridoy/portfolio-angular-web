import {Component, Input} from '@angular/core';
import {ClientInfo} from "../../models/review.model";

@Component({
  selector: 'app-review-client-info',
  imports: [],
  templateUrl: './review-client-info.component.html',
  styleUrl: './review-client-info.component.scss'
})
export class ReviewClientInfoComponent {
  @Input() config!: ClientInfo;
}
