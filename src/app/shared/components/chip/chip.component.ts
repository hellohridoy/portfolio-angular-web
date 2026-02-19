import {Component, Input, input} from '@angular/core';
import {ChipModel} from "./model/chip.model";

@Component({
  selector: 'app-chip',
  imports: [],
  templateUrl: './chip.component.html',
  styleUrl: './chip.component.scss'
})
export class ChipComponent {
  @Input() config: ChipModel = {};
}
