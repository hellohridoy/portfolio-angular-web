// team-assignment.component.ts
import { Component } from '@angular/core';
import {TitleComponent} from "../../../../shared/components/title/title.component";
import {NoDataComponent} from "../../../../shared/components/no-data/no-data.component";
import {PrimaryButtonComponent} from "../../../../shared/components/primary-button/primary-button.component";
import {AddResourceModalComponent} from "./add-resource-modal/add-resource-modal.component";
import {DataTableComponent} from "../../../../shared/components/data-table/data-table.component";
import {TableConfiguration} from "../../../../shared/models/table-config.model";
import {ResourceModel} from "./model/resource.model";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-team-assignment',
  imports: [
    TitleComponent,
    NoDataComponent,
    PrimaryButtonComponent,
    AddResourceModalComponent,
    DataTableComponent,
    NgIf
  ],
  templateUrl: './team-assignment.component.html',
  styleUrl: './team-assignment.component.scss'
})
export class TeamAssignmentComponent {

  showResourceModal = false;
  assignedResources: ResourceModel[] = [];

  titleConfig = {
    title: 'Team Assignment',
    size: 20
  };

  addResourceButtonConfig = {
    label: 'Add Resource',
    fontSize: '12px',
    fontWeight: '800',
    iconLeft: 'assets/svg/add.svg',
    iconHeight: 12,
    textColor: 'text-white'
  }

  noDataConfig = {
    icon: 'assets/svg/user-client.svg',
    label: 'No Resource assigned yet'
  }

  tableConfig: TableConfiguration = {
    columns: [
      { name: 'userName', label: 'Name', type: 'text' },
      { name: 'userId', label: 'User ID', type: 'text' },
      { name: 'department', label: 'Department', type: 'text' },
      { name: 'designation', label: 'Role', type: 'text' },
    ],
    data: [],
    actions: [
      {
        name: 'remove',
        label: 'Remove',
        icon: 'assets/svg/delete.svg',
      }
    ],
    actionsAlign: 'right',
    rowClickable: false,
    loading: false,
    isPagination: false
  }

  handleModalAction() {
    this.showResourceModal = true;
  }

  handleAddWorkLogClose() {
    this.showResourceModal = false;
  }

  handleResourceSelected(selectedResource: ResourceModel) {
    const isAlreadyAssigned = this.assignedResources.some(
      resource => resource.userId === selectedResource.userId
    );

    if (!isAlreadyAssigned) {
      this.assignedResources.push(selectedResource);

      this.tableConfig = {
        ...this.tableConfig,
        data: [...this.assignedResources]
      };
    } else {
      console.log('Resource is already assigned');
    }

    this.showResourceModal = false;
  }

  onActionClick(event: { action: string, row: any }) {
    if (event.action === 'remove') {
      this.removeResource(event.row);
    }
  }

  private removeResource(resourceToRemove: ResourceModel) {
    const index = this.assignedResources.findIndex(resource =>
      resource.userId === resourceToRemove.userId
    );

    if (index > -1) {
      this.assignedResources.splice(index, 1);
      this.tableConfig = {
        ...this.tableConfig,
        data: [...this.assignedResources]
      };
    }
  }
}
