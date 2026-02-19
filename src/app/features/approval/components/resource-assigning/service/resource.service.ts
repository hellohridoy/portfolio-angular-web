import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AssignmentType, ResourceAssignment, ResourceAssignmentResponse } from "../models/resource-assignment.model";

@Injectable({
  providedIn: 'root'
})
export class ResourceService {

  constructor() { }

  getResourceUpdates(): Observable<ResourceAssignment[]> {
    const response: ResourceAssignmentResponse[] = [
      {
        id: '1',
        userName: 'Sumaiya Chowdhury Jerin',
        userImage: 'assets/images/avatars/sumaiya.jpg',
        date: 'Today',
        projectName: 'BRAC Banking Portal',
        fromProject: 'Portfolio Management Portal',
        assignmentType: AssignmentType.FULL_TIME,
      },
      {
        id: '2',
        userName: 'Salman Ahamed Sobuj',
        userImage: 'assets/images/avatars/salman.jpg',
        date: 'Today',
        projectName: 'Calculus Project Management',
        fromProject: 'Banking System',
        assignmentType: AssignmentType.PART_TIME,
      },
      {
        id: '3',
        userName: 'Sharukh Khan Jaman',
        userImage: 'assets/images/avatars/sharukh.jpg',
        date: 'Today',
        projectName: 'Portfolio Management Portal',
        fromProject: 'BRAC Banking Portal',
        assignmentType: AssignmentType.TEMPORARY,
      },
      {
        id: '4',
        userName: 'Sakib Al Hassan Tamim',
        userImage: 'assets/images/avatars/sakib.jpg',
        date: 'Today',
        projectName: 'E-commerce Platform',
        fromProject: 'Mobile App Development',
        assignmentType: AssignmentType.PERMANENT,
      }
    ];

    const assignments: ResourceAssignment[] = response.map(item => ({
      ...item,
      isSelected: false
    }));

    return of(assignments);
  }
}
