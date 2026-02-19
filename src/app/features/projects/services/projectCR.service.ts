import { Injectable } from '@angular/core';
import {BehaviorSubject, map, Observable} from 'rxjs';
import { projectDetails, projectMilestone } from '../model/project_cr.model';
import { UserModel } from '../../../shared/models/user.model';
import { ClientModel } from '../model/clientInformation.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectCRService {

  constructor() {}

  private users: UserModel[] = [
    {
      id: 1,
      pin : 1233,
      name: 'Shihab Ahmed',
      role: 'Capture Manager',
      designation: 'Business Lead',
      email: 'shihab.ahmed@example.com',
      phoneNumber: '+8801711000001',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },
    {
      id: 2,
      pin : 1345,
      name: 'Tasnova Zaman',
      role: 'Delivery Manager',
      designation: 'Business Analyst',
      email: 'tasnova.zaman@example.com',
      phoneNumber: '+8801711000002',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },
    {
      id: 3,
      pin : 1133,
      name: 'Saiful Islam',
      role: 'BA Lead',
      designation: 'Sr. Software Engineer',
      email: 'saiful.islam@example.com',
      phoneNumber: '+8801711000003',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },
    {
      id: 4,
      pin : 1133,
      name: 'Asif Islam',
      role: 'QA Lead',
      designation: 'Sr. Software Engineer',
      email: 'asif.islam@example.com',
      phoneNumber: '+8801711000003',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },
    {
      id: 5,
      pin : 1133,
      name: 'Imtiaz Islam',
      role: 'Tech Lead',
      designation: 'Sr. Software Engineer',
      email: 'imtiaz.islam@example.com',
      phoneNumber: '+8801711000003',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },

    {
      id: 6,
      name: 'Sadia Afrin Yeashmin',
      designation: 'Deputy Manager',
      email: 'sadia23@gmail.com',
      phoneNumber: '+8801711000003',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },
    {
      id: 7,
      name: 'Zakaria Zaki',
      designation: 'Executive',
      email: 'zaki.jak@gmail.com',
      phoneNumber: '+8801711000003',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },
    {
      id: 8,
      pin : 1133,
      name: 'Sadia Afrin Khan',
      role: 'Project Manager',
      designation: 'Lead Software Engineer',
      email: 'sadia.afrin@gmail.com',
      phoneNumber: '+8801711000003',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },

    {
      id: 9,
      pin : 1033,
      name: 'Abdullah Aziz',
      role: 'Project Manager',
      designation: 'Lead Software Engineer',
      email: 'abdullah.aziz@gmail.com',
      phoneNumber: '+8801711000003',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },

    {
      id: 10,
      pin : 1933,
      name: 'Sakib Ahmed',
      role: 'Project Manager',
      designation: 'Lead Software Engineer',
      email: 'sakib.ahmed@gmail.com',
      phoneNumber: '+8801711000003',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },

    {
      id: 11,
      pin : 1043,
      name: 'Sabidul Karim',
      role: 'Project Manager',
      designation: 'Lead Software Engineer',
      email: 'sabidul.karim@gmail.com',
      phoneNumber: '+8801711000003',
      avatarUrl: 'assets/svg/profile_picture.svg'
    },

    {
      id: 12,
      pin : 3133,
      name: 'Afif Hossain',
      role: 'Project Manager',
      designation: 'Lead Software Engineer',
      email: 'afif.hossain@gmail.com',
      phoneNumber: '+8801711000003',
      avatarUrl: 'assets/svg/profile_picture.svg'
    }
  ];
  private clients: ClientModel[] = [
    {
      id: 101,
      clientName: 'BRAC',
      clientDescription: 'Leading NGO in Bangladesh.',
      clientAddress: 'Dhaka, Bangladesh',
      clientWebsite: 'www.brac.net',
      contactPersons: [this.users[5], this.users[6]],
    },
    {
      id: 102,
      clientName: 'BRAC Bank',
      clientDescription: 'Leading Private Bank in Bangladesh.',
      clientAddress: '1 Gulshan Avenue, Dhaka, Bangladesh',
      clientWebsite: 'www.bracbank.com',
      contactPersons: [this.users[5]],
    }
  ];

  private projectDetails: projectDetails[] = [
    {
      projectID: 1,
      projectName: 'BRAC Bank Mobile App',
      captureManager: this.users[0],
      deliveryManager: this.users[1],
      BA_Lead: this.users[2],
      OA_Lead: this.users[3],
      clientInformation: this.clients[0],
      milestoneList: [
        {
          milestoneID: 1001,
          milestoneName: 'Deployment to Production',
          category: 'DEVELOPMENT',
          status: 'IN PROGRESS',
          billable: 'BILLABLE',
          totalMilestone: 10,
          currentMilestone: 5,
          projectManager: this.users[7],
          techLead: this.users[4],
          resourceCount: 12,
          startDate : "25.8.2025",
          endDate : "12.12.2026",
        },
        {
          milestoneID: 1002,
          milestoneName: 'Team kickoff Meeting',
          category: 'R&D',
          status: 'COMPLETED',
          billable: 'NON-BILLABLE',
          totalMilestone: 10,
          currentMilestone: 7,
          projectManager: this.users[8],
          techLead: this.users[4],
          resourceCount: 3,
          startDate : "25.8.2025",
          endDate : "12.12.2026",
        },
        {
          milestoneID: 1003,
          milestoneName: 'Client Feedback Incorporated',
          category: 'DEVELOPMENT',
          status: 'IN PROGRESS',
          billable: 'BILLABLE',
          totalMilestone: 10,
          currentMilestone: 7,
          projectManager: this.users[9],
          techLead: this.users[4],
          resourceCount: 3,
          startDate : "25.8.2025",
          endDate : "12.12.2026",
        },
        {
          milestoneID: 1004,
          milestoneName: 'Testing & QA Sign-Off',
          category: 'DEVELOPMENT',
          status: 'IN PROGRESS',
          billable: 'BILLABLE',
          totalMilestone: 10,
          currentMilestone: 8,
          projectManager: this.users[10],
          techLead: this.users[4],
          resourceCount: 3,
          startDate : "25.8.2025",
          endDate : "12.12.2026",
        },
        {
          milestoneID: 1005,
          milestoneName: 'Improvements',
          category: 'DEVELOPMENT',
          status: 'IN PROGRESS',
          billable: 'BILLABLE',
          totalMilestone: 10,
          currentMilestone: 8,
          projectManager: this.users[11],
          techLead: this.users[4],
          resourceCount: 12,
          startDate : "25.8.2025",
          endDate : "12.12.2026",
        },
      ]
    },
    {
      projectID: 2,
      projectName: 'Microfinance Mobile App',
      captureManager: this.users[0],
      deliveryManager: this.users[1],
      BA_Lead: this.users[2],
      OA_Lead: this.users[3],
      clientInformation: this.clients[0],
      milestoneList: [
        {
          milestoneID: 1001,
          milestoneName: 'Deployment to Production',
          category: 'Development',
          status: 'In Progress',
          billable: 'BILLABLE',
          totalMilestone: 10,
          currentMilestone: 5,
          projectManager: this.users[7],
          techLead: this.users[4],
          resourceCount: 12,
          startDate : "25.8.2025",
          endDate : "12.12.2026",
        },
        {
          milestoneID: 1002,
          milestoneName: 'Team kickoff Meeting',
          category: 'R&D',
          status: 'COMPLETED',
          billable: 'NON-BILLABLE',
          totalMilestone: 10,
          currentMilestone: 7,
          projectManager: this.users[7],
          techLead: this.users[4],
          resourceCount: 3,
          startDate : "25.8.2025",
          endDate : "12.12.2026",
        },
        {
          milestoneID: 1002,
          milestoneName: 'Client Feedback Incorporated',
          category: 'DEVELOPMENT',
          status: 'IN PROGRESS',
          billable: 'BILLABLE',
          totalMilestone: 10,
          currentMilestone: 7,
          projectManager: this.users[7],
          techLead: this.users[4],
          resourceCount: 3,
          startDate : "25.8.2025",
          endDate : "12.12.2026",
        },
      ]
    },
    {
      projectID: 3,
      projectName: 'Microfinance Mobile App',
      captureManager: this.users[0],
      deliveryManager: this.users[1],
      BA_Lead: this.users[2],
      OA_Lead: this.users[3],
      clientInformation: this.clients[0],
      milestoneList: [
        {
          milestoneID: 1001,
          milestoneName: 'Deployment to Production',
          category: 'Development',
          status: 'In Progress',
          billable: 'BILLABLE',
          totalMilestone: 10,
          currentMilestone: 5,
          projectManager: this.users[7],
          techLead: this.users[4],
          resourceCount: 12,
          startDate : "25.8.2025",
          endDate : "12.12.2026",
        },
        {
          milestoneID: 1002,
          milestoneName: 'Team kickoff Meeting',
          category: 'R&D',
          status: 'COMPLETED',
          billable: 'NON-BILLABLE',
          totalMilestone: 10,
          currentMilestone: 7,
          projectManager: this.users[7],
          techLead: this.users[4],
          resourceCount: 3,
          startDate : "25.8.2025",
          endDate : "12.12.2026",
        },
      ]
    },
  ];

  private projectDetailsWithMilestones = new BehaviorSubject<projectDetails[]>(this.projectDetails);

  getSpecificProjectDetails(projectId: number): Observable<projectDetails | null> {
    return this.projectDetailsWithMilestones.asObservable().pipe(
      map(list => list.find(p => p.projectID === projectId) ?? null)
    );
  }
}
