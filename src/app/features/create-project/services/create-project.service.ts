import { Injectable } from '@angular/core';
import {ProjectCategoryApiResponse, ProjectCategoryModel} from "../models/project-category.model";
import {BehaviorSubject, Observable, of} from "rxjs";
import {DropdownConfig, DropdownOption} from "../../../shared/models/dropdown-config.model";
import {ClientInfo, keyIndividuals, ReviewProjectInfo, TimelineInfo} from "../models/review.model";
import {timeAssignmentListItem} from "../models/timeAssignment.model";
import {HttpParams} from "@angular/common/http";
import {AllUrls} from "../../../api/all_urls";
import {ApiService} from "../../../core/services/api.service";
import {catchError, map} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class CreateProjectService {

    private selectedOption = new BehaviorSubject<'billable' | 'non-billable'>('billable');
  selectedOption$ = this.selectedOption.asObservable();

  constructor(private apiService: ApiService) {}

  setOption(option: 'billable' | 'non-billable') {
    this.selectedOption.next(option);
  }
  private projects: DropdownOption[] = [
    { id: 1, label: 'BRAC Banking Portal' },
    { id: 2, label: 'Microfinance Mobile App' },
    { id: 3, label: 'Client Portal Enhancement' },
    { id: 4, label: 'BRAC Banking Mobile App' },
    { id: 5, label: 'BRAC - Enterprise Resource Planning' },
  ];


  private projectCategories: ProjectCategoryModel[] = [
    { id: 1, name: 'Development' },
    { id: 2, name: 'AMC' },
    { id: 3, name: 'Support' },
    { id: 4, name: 'AMC & Support' },
    { id: 5, name: 'Manage IT Services' },
    { id: 6, name: 'R&D' },
  ];

  getProjects(): DropdownOption[] {
    return this.projects;
  }

  getProjectCategories(): ProjectCategoryModel[] {
    return this.projectCategories;
  }

  private dropdownData = {
    projectCategory: [
      {id: 1, label: 'Category 1', value: 'category1'},
      {id: 2, label: 'Category 2', value: 'category2'},
      {id: 3, label: 'Category 3', value: 'category3'},
    ],
    clientOrgType: [
      {id: 1, label: 'Type 1', value: 'type1'},
      {id: 2, label: 'Type 2', value: 'type2'},
      {id: 3, label: 'Type 3', value: 'type3'},
    ],
    status: [
      {id: 1, label: 'Pending', value: 'pending'},
      {id: 2, label: 'Delivered', value: 'delivered'},
      {id: 3, label: 'Reject', value: 'reject'},
    ],
    costCenter: [
      {id: 1, label: 'Value 1', value: 'value1'},
      {id: 2, label: 'Value 2', value: 'value2'},
      {id: 3, label: 'Value 3', value: 'value3'},
    ],
    captureManager: [
      {id: 1, label: 'Capture Manager 1', value: 'captureManager1'},
      {id: 2, label: 'Capture Manager 2', value: 'captureManager2'},
      {id: 3, label: 'Capture Manager 3', value: 'captureManager3'},
    ],
    projectManager: [
      {id: 1, label: 'Project Manager 1', value: 'projectManager1'},
      {id: 2, label: 'Project Manager 2', value: 'projectManager2'},
      {id: 3, label: 'Project Manager 3', value: 'projectManager3'},
    ],
    deliveryManager: [
      {id: 1, label: 'Delivery Manager 1', value: 'deliveryManager1'},
      {id: 2, label: 'Delivery Manager 2', value: 'deliveryManager2'},
      {id: 3, label: 'Delivery Manager 3', value: 'deliveryManager3'},
    ],
    baLead: [
      {id: 1, label: 'BA Lead 1', value: 'baLead1'},
      {id: 2, label: 'BA Lead 2', value: 'baLead2'},
      {id: 3, label: 'BA Lead 3', value: 'baLead3'},
    ],
    techLead: [
      {id: 1, label: 'Tech Lead 1', value: 'techLead1'},
      {id: 2, label: 'Tech Lead 2', value: 'techLead2'},
      {id: 3, label: 'Tech Lead 3', value: 'techLead3'},
    ],
    qaLead: [
      {id: 1, label: 'QA Lead 1', value: 'qaLead1'},
      {id: 2, label: 'QA Lead 2', value: 'qaLead2'},
      {id: 3, label: 'QA Lead 3', value: 'qaLead3'},
    ],
  }

  getDropdownConfigs(): DropdownConfig[] {
    return [
      {
        id: 'projectCategory',
        options: this.dropdownData.projectCategory
      },
      {
        id: 'clientOrgType',
        options: this.dropdownData.clientOrgType
      }, {
        id: 'status',
        options: this.dropdownData.status
      }, {
        id: 'costCenter',
        options: this.dropdownData.costCenter
      }, {
        id: 'captureManager',
        options: this.dropdownData.captureManager
      }, {
        id: 'projectManager',
        options: this.dropdownData.projectManager
      }, {
        id: 'deliveryManager',
        options: this.dropdownData.deliveryManager
      }, {
        id: 'baLead',
        options: this.dropdownData.baLead
      }, {
        id: 'techLead',
        options: this.dropdownData.techLead
      }, {
        id: 'qaLead',
        options: this.dropdownData.qaLead
      }
    ];
  }

  getKeyIndividualsInfo(): keyIndividuals {
    return {
      captureManager: 'Nazifa Taslim Lubna',
      captureManagerPin:2318,
      projectManger: 'Md. Iftekhar Rahman',
      projectMangerPin:2335,
      deliveryManager: 'Muhammad Bakhtiyar Khilji',
      deliveryManagerPin:1234,
      bALead: 'Salaman Khan',
      bALeadPin: 2345,
      techLead: 'Jabed sultan Piash',
      techLeadPin:1345,
      qALead: 'Lita Mouri Sarkar',
      qALeadPin:5432,
    };
  }

  getProjectInfo(): ReviewProjectInfo {
    return {
      contractName: 'Brac Bank Mobile App MVP development',
      projectName: 'Enterprise CRM Implementation',
      client: 'BRAC Bank Limited',
      projectCategory: 'DEVELOPMENT',
      clientOrgType: 'BRAC',
      status: 'IN PROGRESS',
      problemStatement: `Sales and solution teams at BRAC struggle to track and manage client opportunities efficiently due to fragmented data presentation, unclear ownership, and lack of visibility into pain points and deal stages. This results in delayed responses, missed follow-ups, and difficulty in prioritizing high-value leads!`,
      valuation: 75000,
      assignedDate: '16.06.25',
      mondayLink: 'https://monday.com/ckOxb9xFAOg',
      jiraLink: 'https://www.atlassian.com/software/jira?refer=jira.com'
    };
  }

  getProjectTimelineInfo(): TimelineInfo {
    return {
      tentativeStartDate: new Date('2024-01-15'),
      tentativeEndDate: new Date('2024-06-30'),
      actualStartDate: new Date('2024-01-20'),
      actualEndDate: new Date('2024-07-15')
    };
  }

  getClientInfo(): ClientInfo {
    return {
      name: 'BRAC Bank',
      industry: 'Financial Services',
      address: '1 Gulshan Avenue, Dhaka 1212, Bangladesh',
      website: 'www.bracbank.com',
      contacts: [
        {
          name: 'Sadia Afrin Yeashmin',
          phone: '01925628125',
          designation: 'Deputy Manger',
          email: 'sadia23@gmail.com'
        },
        {
          name: 'Zakaria Zaki',
          phone: '01712345654',
          designation: 'Executive',
          email: 'zaki.jak@gmail.com'
        }
      ]
    };
  }
  getProjectSummaryItem(): Observable<timeAssignmentListItem[]> {
    const data: timeAssignmentListItem[] =[
      {
        "name": "Marvin McKinney",
        "id": 1233,
        "department": 'Delivery & Governance',
        "role": "Project Manager",
      },
      {
        "name": "Mukhlesur Rahman",
        "id": 1225,
        "department": 'Frontend',
        "role": "Sr. Software Enginer",
      },
      {
        "name": "Jobayer Hossain",
        "id": 1264,
        "department": 'User Experience',
        "role": "Sr. Software Enginer",
      },
      {
        "name": "Narayon Saha",
        "id": 1231,
        "department": 'Backend',
        "role": "Sr, UI UX Designer",
      },
      {
        "name": "safiul Alam",
        "id": 1247,
        "department": 'Software Quality Assurance',
        "role": "Sr. SQA",
      },
    ];

    return of(data);
  }


  getCategories(page: number = 1, perPage: number = 100): Observable<ProjectCategoryModel[]> {

    const params = new HttpParams()
      .set('page', page.toString())
      .set('per_page', perPage.toString());

    return this.apiService
      .get<ProjectCategoryApiResponse>(AllUrls.getProjectCategoriesUrl(), { params })
      .pipe(
        map(res => res.data),
        catchError(() => of([]))
      );
  }
}
