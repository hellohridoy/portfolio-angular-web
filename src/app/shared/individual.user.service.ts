import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface UserData {
  id: string;
  name: string;
  role: string;
  allocation: number;
  assignedProject: string;
  loggedPlanned: string;
  utilization: number;
  badge?: string;
  level: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserDataService {
  private selectedUserSubject = new BehaviorSubject<UserData | null>(null);
  public selectedUser$ = this.selectedUserSubject.asObservable();

  setSelectedUser(userData: UserData): void {
    this.selectedUserSubject.next(userData);
  }

  getSelectedUser(): UserData | null {
    return this.selectedUserSubject.value;
  }

  clearSelectedUser(): void {
    this.selectedUserSubject.next(null);
  }
}
