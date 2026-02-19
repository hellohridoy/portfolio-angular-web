import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import {AllocationUpdate, AllocationUpdateResponse} from "../models/allocation-update.model";

@Injectable({
  providedIn: 'root'
})
export class AllocationUpdateService {

  constructor() { }

  getAllocationUpdates(): Observable<AllocationUpdate[]> {
    const response: AllocationUpdateResponse[] = [
      {
        id: '1',
        userName: 'Sumaiya Chowdhury Jerin',
        userImage: 'assets/images/avatars/sumaiya.jpg',
        date: 'Today',
        projectName: 'BRAC Banking Portal',
        fromPercentage: '40%',
        toPercentage: '50%',
      },
      {
        id: '2',
        userName: 'Salman Ahamed Sobuj',
        userImage: 'assets/images/avatars/salman.jpg',
        date: 'Today',
        projectName: 'Portfolio Management Portal',
        fromPercentage: '50%',
        toPercentage: '50%',
      },
      {
        id: '3',
        userName: 'Sharukh Khan Jaman',
        userImage: 'assets/images/avatars/sharukh.jpg',
        date: 'Today',
        projectName: 'Calculus Project Management',
        fromPercentage: '60%',
        toPercentage: '40%',
      },
      {
        id: '4',
        userName: 'Sakib Al Hassan Tamim',
        userImage: 'assets/images/avatars/sakib.jpg',
        date: 'Today',
        projectName: 'Portfolio Management Portal',
        fromPercentage: '30%',
        toPercentage: '100%',
      }
    ];

    // Convert response to AllocationUpdate with isSelected defaulting to false
    const allocationUpdates: AllocationUpdate[] = response.map(item => ({ ...item, isSelected: false }));
    return of(allocationUpdates);
  }
}
