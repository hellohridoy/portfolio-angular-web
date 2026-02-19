import {Component, OnInit} from '@angular/core';
import {Location, NgOptimizedImage} from "@angular/common";
import {Router} from "@angular/router";
import {ProjectCRService} from "../../services/projectCR.service";
import {ProjectReviewComponent} from "../../../create-project/components/project-review/project-review.component";

@Component({
  selector: 'app-project-details',
  imports: [
    NgOptimizedImage,
    ProjectReviewComponent
  ],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.scss'
})
export class ProjectDetailsComponent implements OnInit{

  projectName?: string;


  constructor(
    private location: Location,
  ) {}


  ngOnInit() {
    this.projectName = history.state?.projectName ?? "";
  }

  goBack() {
    this.location.back();
  }


}




