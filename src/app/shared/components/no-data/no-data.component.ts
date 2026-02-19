import {Component, Input} from '@angular/core';
import {NoDataConfig} from "../../models/no-data.config";

@Component({
  selector: 'app-no-data',
  imports: [],
  templateUrl: './no-data.component.html',
  styleUrl: './no-data.component.scss'
})
export class NoDataComponent {
  @Input() config!: NoDataConfig;
}
