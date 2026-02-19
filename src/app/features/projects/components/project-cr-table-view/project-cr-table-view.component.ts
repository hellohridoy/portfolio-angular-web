import {Component, OnInit} from '@angular/core';
import {Router} from "@angular/router";
import {projectDetails} from "../../model/project_cr.model";
import {ProjectCRService} from "../../services/projectCR.service";
import {Location, NgOptimizedImage} from "@angular/common";
import {ReusableDropdownComponent} from "../../../../shared/components/dropdown/dropdown.component";
import {DropdownOption} from "../../../../shared/models/dropdown-config.model";
import {UserModel} from "../../../../shared/models/user.model";
import {ClientInformationCardComponent} from "./client-information-card/client-information-card.component";
import {KeyIndividualsCardConfig} from "./model/key-individual-config.model";
import {KeyIndividualsCardComponent} from "./key-individuals-card/key-individuals-card.component";

@Component({
  selector: 'app-project-cr-table-view',
  imports: [
    ReusableDropdownComponent,
    ClientInformationCardComponent,
    KeyIndividualsCardComponent,
  ],
  templateUrl: './project-cr-table-view.component.html',
  styleUrl: './project-cr-table-view.component.scss'
})
export class ProjectCrTableViewComponent implements OnInit{
  receivedProjectId!: number | null;
  projectDetailsWithMilestones: projectDetails | null = null;
  loading = false;
  projectName?: string;
  projectManagers: UserModel[] = [];

  keyIndividualsConfig: KeyIndividualsCardConfig | null = null;

  expanded: Record<number, boolean> = {};

  constructor(
    private router: Router,
    private projectCRService: ProjectCRService,
    private location: Location,
  ) {}

  ngOnInit() {

    this.receivedProjectId = history.state?.projectId ?? null;
    this.projectName = history.state?.projectName ?? "";


    if (this.receivedProjectId !== null) {
      this.fetchProjectDetails(this.receivedProjectId);
    } else {
      console.warn('No projectId in router state.');
    }
  }

  private extractDistinctProjectManagers(p: projectDetails | null): void {
    const seen = new Set<number>();
    const unique: UserModel[] = [];

    p?.milestoneList?.forEach(ms => {
      const pm = ms.projectManager;
      if (pm && !seen.has(pm.id)) {
        seen.add(pm.id);
        unique.push(pm);
      }
    });

    this.projectManagers = unique;
  }


  toggleRow(i: number) {
    this.expanded[i] = !this.expanded[i];
  }

  private fetchProjectDetails(projectId: number): void {
    this.loading = true;

    this.projectCRService.getSpecificProjectDetails(projectId).subscribe({
      next: (data) => {
        this.projectDetailsWithMilestones = data;
        if (data) {
          this.extractDistinctProjectManagers(data);

          const firstM = data.milestoneList?.[0];
          this.keyIndividualsConfig = {
            title: 'Key Individuals',
            captureManager: data.captureManager ?? null,
            projectManager: firstM?.projectManager ?? null,
            deliveryManager: data.deliveryManager ?? null,
            baLead: data.BA_Lead ?? null,
            techLead: firstM?.techLead ?? null,
            oaLead: data.OA_Lead ?? null,
          };
        } else {
          this.keyIndividualsConfig = null;
          console.warn(`Project not found for id=${projectId}`);
        }
      },
      error: (err) => {
        console.error('Failed to load project:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  categories: DropdownOption[] = [
    { id: 1, label: 'Development' },
    { id: 2, label: 'R&D' },
  ];
  selectedCategory:DropdownOption | null = null;

  onCategorySelected(option: DropdownOption | DropdownOption[] | null) {
    this.selectedCategory = Array.isArray(option) ? (option?.[0] ?? null) : option;
    // console.log('Selected project:', this.selectedProject);
  }

  statusList: DropdownOption[] = [
    { id: 1, label: 'In-Progress' },
    { id: 2, label: 'Completed' },
  ];
  selectedStatus:DropdownOption | null = null;

  onStatusSelected(option: DropdownOption | DropdownOption[] | null) {
    this.selectedStatus = Array.isArray(option) ? (option?.[0] ?? null) : option;
  }

  goBack() {
    this.location.back();
  }

  goToProjectDetailsView() {
    this.router.navigate(
      ['/projects', 'project-details'],
      { state: { projectName : this.projectName ?? "" } }
    );
  }


}
