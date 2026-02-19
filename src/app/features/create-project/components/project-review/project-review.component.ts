import {Component, OnInit, signal} from '@angular/core';
import {TimelineCardComponent} from "../../../../shared/components/timeline-card/timeline-card.component";
import {Milestone} from "../../models/milestone.model";
import {ClientInfo, keyIndividuals, ReviewProjectInfo, TimelineInfo} from "../../models/review.model";
import {CreateProjectService} from "../../services/create-project.service";
import {ReviewProjectInfoComponent} from "../review-project-info/review-project-info.component";
import {ReviewProjectTimelineComponent} from "../review-project-timeline/review-project-timeline.component";
import {TitleComponent} from "../../../../shared/components/title/title.component";
import {DataTableComponent} from "../../../../shared/components/data-table/data-table.component";
import {TableColumn, TableConfiguration} from "../../../../shared/models/table-config.model";
import {timeAssignmentListItem} from "../../models/timeAssignment.model";
import {ReviewKeyIndividualsComponent} from "../review-key-individuals/review-key-individuals.component";
import {ReviewClientInfoComponent} from "../review-client-info/review-client-info.component";

@Component({
  selector: 'app-project-review',
  standalone: true,
  imports: [
    ReviewProjectInfoComponent,
    TimelineCardComponent,
    ReviewProjectInfoComponent,
    ReviewProjectTimelineComponent,
    TitleComponent,
    DataTableComponent,
    ReviewKeyIndividualsComponent,
    ReviewClientInfoComponent
  ],
  templateUrl: './project-review.component.html',
  styleUrl: './project-review.component.scss'
})
export class ProjectReviewComponent implements OnInit{
  projectInfo!: ReviewProjectInfo;
  keyIndividualInfo!: keyIndividuals;
  clientInfo!: ClientInfo;
  projectTimelineInfo: { label: { title: string; color: string; size: number }, value: { title: string } }[] = [];
  timeAssignTableConfig!: TableConfiguration;
  timeAssignmentListData: timeAssignmentListItem[] = [];
  milestones = signal<Milestone[]>([
    { id: 1, title: 'Requirement Analysis Completed', status: 'IN PROGRESS', percentage: 25, progress: 50 },
    { id: 2, title: 'Wireframes Approved', status: 'IN PROGRESS', percentage: 25, progress: 50 },
    { id: 3, title: 'UI Design Finalized', status: 'IN PROGRESS', percentage: 25, progress: 50 },
    { id: 4, title: 'Testing & QA Sign-Off', status: 'IN PROGRESS', percentage: 25, progress: 50 },
  ]);

  onCardClick(milestone: Milestone) {
    console.log('Clicked milestone:', milestone);
  }

  constructor(private projectService: CreateProjectService) {
    this.projectInfo = this.projectService.getProjectInfo();
    this.keyIndividualInfo = this.projectService.getKeyIndividualsInfo();
    this.clientInfo = this.projectService.getClientInfo();
  }
  ngOnInit(): void {
    this.projectService.getProjectSummaryItem().subscribe(data => {
      this.timeAssignmentListData = data;
      this.setTableConfig();
    });
    const timeline: TimelineInfo = this.projectService.getProjectTimelineInfo();

    this.projectTimelineInfo = [
      {
        label: { title: 'Tentative Start Date', color: '#64748B', size: 14},
        value: { title: this.formatDate(timeline.tentativeStartDate) }
      },
      {
        label: { title: 'Tentative End Date', color: '#64748B', size: 14},
        value: { title: this.formatDate(timeline.tentativeEndDate) }
      },
      {
        label: { title: 'Actual Start Date', color: '#64748B', size: 14},
        value: { title: this.formatDate(timeline.actualStartDate) }
      },
      {
        label: { title: 'Actual End Date', color: '#64748B', size: 14},
        value: { title: this.formatDate(timeline.actualEndDate) }
      }
    ];
  }
  private formatDate(date: Date | null | undefined): string {
    if (!date) return '-';
    return new Intl.DateTimeFormat('en-GB', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    }).format(date);
  }

  timelineTitle = {
    title: 'Timeline',
  };

  milestoneTitle = {
    title: 'Milestones',
  };

  timeAssignment = {
    title: 'Time Assignment',
  };

  keyIndividual = {
    title: 'Key Individual',
  };

  clientInfoTitle = {
    title: 'Client Information',
  };


  private setTableConfig(): void {
    this.timeAssignTableConfig = {
      columns: this.timeAssignmentColumns,
      data: this.timeAssignmentListData,
      actionsAlign: 'center',
      rowClickable: false,
      actions: [],
      loading: false,
      emptyMessage: 'No data available',
      actionHeaderClass: 'mr-5'
    };
  }

  timeAssignmentColumns: TableColumn[] = [
    { name: 'name', label: 'Name & ID', cellClass:'text-[#4338CA] font-bold text-sm pl-5', headerClass:'font-bold text-sm text-[#0F172A]' },
    { name: 'department', label: 'Department', cellClass:'font-medium text-[#0F172A] text-sm',headerClass:'font-bold text-sm text-[#0F172A]'  },
    { name: 'role', label: 'Role',cellClass:'font-medium text-[#0F172A] text-sm', headerClass:'font-bold text-sm text-[#0F172A]'},
  ];


}
