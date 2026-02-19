import {Component, input} from '@angular/core';
import {StatisticCardConfig} from "../../model/dashboard.model";

@Component({
  selector: 'app-dashboard-statistic-card',
  standalone: true,

  templateUrl: './dashboard-statistic-card.html',
  styleUrl: './dashboard-statistic-card.scss'
})
export class StatCardComponent {

  config = input<StatisticCardConfig>({
    title: '',
    mainText: '',
    icon: '',
    footerLeftValue: 0,
    footerLeftLabel: '',
    footerRightValue: 0,
    footerRightLabel: '',
  });
}
