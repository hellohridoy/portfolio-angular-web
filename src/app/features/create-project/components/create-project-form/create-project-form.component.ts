import { Component } from '@angular/core';
import {CommonModule, Location, NgOptimizedImage} from '@angular/common';
import {StepperComponent} from "../../../../shared/components/stepper/stepper.component";
import {HeaderComponent} from "../../../../layout/main-layout/header/header.component";
import {ProjectInformationComponent} from "../project-information/project-information.component";
import {PrimaryButtonComponent} from "../../../../shared/components/primary-button/primary-button.component";
import {ClientInformationComponent} from "../client-information/client-information.component";
import {ProjectReviewComponent} from "../project-review/project-review.component";
import {TeamAssignmentComponent} from "../team-assignment/team-assignment.component";
import {TimelineMilestoneComponent} from "../timeline-milestone/timeline-milestone.component";
import {KeyIndividualsComponent} from "../key-individuals/key-individuals.component";
import {AddMilestoneComponent} from "../add-milestone/add-milestone.component";
import {
  SuccessfulProjectCreateModalComponent
} from "../successful-project-create-modal/successful-project-create-modal.component";

@Component({
  selector: 'app-create-project-form',
  standalone: true,
  imports: [CommonModule, StepperComponent, HeaderComponent, PrimaryButtonComponent, ProjectInformationComponent, ClientInformationComponent, ProjectReviewComponent, TimelineMilestoneComponent, KeyIndividualsComponent, TeamAssignmentComponent, SuccessfulProjectCreateModalComponent, NgOptimizedImage],
  templateUrl: './create-project-form.component.html',
  styleUrl: './create-project-form.component.scss'
})
export class CreateProjectFormComponent {
  showCreateProjectSuccessModal = false;

  steps = [
    'Project Information',
    'Client Information',
    'Key Individuals',
    'Team Assignment',
    'Timeline & Milestones',
    'Review'
  ];

  currentStep = 0;

  constructor(private location: Location) {}

  nextStep() {
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  onStepChange(index: number) {
    this.currentStep = index;
  }

  goBack() {
    this.location.back();
  }

  submitProject() {
    this.showCreateProjectSuccessModal=true;
  }

  onCreateProjectModalClose(): void {
    this.showCreateProjectSuccessModal = false;
  }
}
