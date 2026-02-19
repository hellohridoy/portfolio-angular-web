import {Component, Input, OnInit} from '@angular/core';
import {keyIndividuals} from "../../models/review.model";
import {TitleConfig} from "../../../../shared/models/title-config.model";
import {ReviewCardTextComponent} from "../review-card-text/review-card-text.component";
import {TitleComponent} from "../../../../shared/components/title/title.component";

@Component({
  selector: 'app-review-key-individuals',
  imports: [
    ReviewCardTextComponent,
    TitleComponent

  ],
  templateUrl: './review-key-individuals.component.html',
  styleUrl: './review-key-individuals.component.scss'
})
export class ReviewKeyIndividualsComponent implements OnInit{
  @Input() config!: keyIndividuals;
  mainInfo: { label: TitleConfig; value: TitleConfig }[] = [];

  ngOnInit() {
    this.mainInfo = [
      {
        label: { title: 'Capture Manager', color: '#64748B', size: 14 },
        value: { title: `${this.config?.captureManager || '-'} - ${this.config?.captureManagerPin || '-'}` }
      },
      {
        label: { title: 'Project Manager', color: '#64748B', size: 14 },
        value: { title: `${this.config?.projectManger || '-'} - ${this.config?.projectMangerPin || '-'}` }
      },
      {
        label: { title: 'Delivery Manager', color: '#64748B', size: 14 },
        value: { title: `${this.config?.deliveryManager || '-'} - ${this.config?.deliveryManagerPin || '-'}` }
      },
      {
        label: { title: 'BA Lead', color: '#64748B', size: 14 },
        value: { title: `${this.config?.bALead || '-'} - ${this.config?.bALeadPin || '-'}` }
      },
      {
        label: { title: 'Tech Lead', color: '#64748B', size: 14 },
        value: { title: `${this.config?.techLead || '-'} - ${this.config?.techLeadPin || '-'}` }
      },
      {
        label: { title: 'QA Lead', color: '#64748B', size: 14 },
        value: { title: `${this.config?.qALead || '-'} - ${this.config?.qALeadPin || '-'}` }
      },
    ];
  }

}
