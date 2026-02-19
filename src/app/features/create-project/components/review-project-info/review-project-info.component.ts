import {Component, Input, OnInit} from '@angular/core';
import {ReviewProjectInfo} from "../../models/review.model";
import {TitleComponent} from "../../../../shared/components/title/title.component";
import {ReviewCardTextComponent} from "../review-card-text/review-card-text.component";
import {TitleConfig} from "../../../../shared/models/title-config.model";
import {NgClass} from "@angular/common";

@Component({
  selector: 'app-review-project-info',
  imports: [
    TitleComponent,
    ReviewCardTextComponent,
    NgClass
  ],
  templateUrl: './review-project-info.component.html',
  styleUrl: './review-project-info.component.scss'
})
export class ReviewProjectInfoComponent implements OnInit{
  @Input() project!: ReviewProjectInfo;
  mainInfo: { label: TitleConfig; value: TitleConfig }[] = [];
  chipInfo: { label: TitleConfig; value: TitleConfig }[] = [];
  otherInfo: { label: TitleConfig; value: TitleConfig; isLink?: boolean }[] = [];
  jiraLinkInfo!: TitleConfig;

  ngOnInit() {
    this.mainInfo = [
      {
        label: { title: 'Contract Name', color: '#64748B', size: 14 },
        value: { title: this.project?.contractName || '-' }
      },
      {
        label: { title: 'Project Name', color: '#64748B', size: 14 },
        value: { title: this.project?.projectName || '-' }
      },
      {
        label: { title: 'Client', color: '#64748B', size: 14 },
        value: { title: this.project?.client || '-' }
      },
    ];

    this.chipInfo = [
      {
        label: { title: 'Project Category', color: '#64748B', size: 14 },
        value: { title: this.project?.projectCategory || '-' }
      },
      {
        label: { title: 'Client Organization Type', color: '#64748B', size: 14 },
        value: { title: this.project?.clientOrgType || '-' }
      },
      {
        label: { title: 'Status', color: '#64748B', size: 14 },
        value: { title: this.project?.status || '-' }
      }
    ];

    this.otherInfo = [
      {
        label: { title: 'Valuation (৳)', color: '#64748B', size: 14 },
        value: { title: this.project?.valuation || '-' }
      },
      {
        label: { title: 'Assigned Date', color: '#64748B', size: 14 },
        value: { title: this.project?.assignedDate || '-' }
      },
      {
        label: { title: 'Assigned Date', color: '#64748B', size: 14 },
        value: { title: this.project?.assignedDate || '-' }
      },
      {
        label: { title: 'Monday.com Unique Identifier', color: '#64748B', size: 14 },
        value: { title: this.project?.mondayLink || '-' },
        isLink: true
      },
    ];

    this.jiraLinkInfo = {
      title: this.project?.jiraLink || '-',
    };
  }

    jiraLink = {
    title: 'Status',
    color:"#64748B",
    size:14,
  };

  problemStatementLabel = {
    title: 'Problem Statement',
    color:"#1C1A26",
    size:16,
  };
  others = {
    title: 'Others',
    color:"#1C1A26",
    size:16,
  };

  getChipClasses(value: string): string {
    switch (value.toLowerCase()) {
      case 'development':
        return 'bg-[#E0E7FF] text-[#312E81]';
      case 'brac':
        return 'bg-[#FAE8FF] text-[#701A75]';
      case 'in progress':
        return 'bg-[#FEF9C3] text-[#713F12]';
      default:
        return 'bg-gray-100 text-gray-700'; // fallback
    }
  }


}

