import {Component, OnInit, signal} from '@angular/core';
import {TitleComponent} from "../../../../shared/components/title/title.component";
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {DateInputComponent} from "../../../../shared/components/date-input/date-input.component";
import {PrimaryButtonComponent} from "../../../../shared/components/primary-button/primary-button.component";
import {NoDataComponent} from "../../../../shared/components/no-data/no-data.component";
import {AddMilestoneComponent} from "../add-milestone/add-milestone.component";
import {AddMilestone, Milestone} from "../../models/milestone.model";
import {TimelineCardComponent} from "../../../../shared/components/timeline-card/timeline-card.component";

@Component({
  selector: 'app-timeline-milestone',
  imports: [
    TitleComponent,
    FormsModule,
    ReactiveFormsModule,
    DateInputComponent,
    PrimaryButtonComponent,
    NoDataComponent,
    AddMilestoneComponent,
    TimelineCardComponent
  ],
  templateUrl: './timeline-milestone.component.html',
  styleUrl: './timeline-milestone.component.scss'
})
export class TimelineMilestoneComponent implements OnInit{
  filterForm!: FormGroup;
  showWorkLogModal = false;
  constructor(
    private fb: FormBuilder,
  ) {}

  // milestones: AddMilestone[] = [];

  ngOnInit() {
    this.filterForm = this.fb.group({
      tentativeStartDate: [null],
      tentativeEndDate: [null],
      actualStartDate: [null],
      actualEndDate: [null],
    });

  }

  titleConfig = {
    title: 'Timeline & Milestones',
    size:20
  };

  noDataConfig = {
    icon: 'assets/svg/no_milestone.svg',
    label: 'No projects found'
  };

  addMilestoneButtonConfig= {
    label:'Add Milestone',
    fontSize:'12px',
    fontWeight:'800',
    iconLeft:'assets/svg/add.svg',
    iconHeight:12,
    textColor:'text-white'
  };

  handleModalAction(){
    this.showWorkLogModal=true;
  }

  onWorkLogModalClose(): void {
    this.showWorkLogModal = false;
  }
  onAddWorkLog(milestone: AddMilestone): void {
    // create a new milestone object with an id
    const newMilestone: Milestone = {
      id: Date.now(), // unique id
      title: milestone.name,
      status: 'NOT STARTED',  // default status
      percentage: milestone.weight ?? 0,
      progress: 0
    };

    // update signal
    this.milestones.update(prev => [...prev, newMilestone]);

    this.showWorkLogModal = false;
  }


  milestones = signal<Milestone[]>([
    { id: 1, title: 'Requirement Analysis Completed', status: 'IN PROGRESS', percentage: 25, progress: 50 },
    { id: 2, title: 'Wireframes Approved', status: 'IN PROGRESS', percentage: 25, progress: 50 },
    { id: 3, title: 'UI Design Finalized', status: 'IN PROGRESS', percentage: 25, progress: 50 },
    { id: 4, title: 'Testing & QA Sign-Off', status: 'IN PROGRESS', percentage: 25, progress: 50 },
  ]);

}
