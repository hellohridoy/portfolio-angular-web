import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../../../core/services/api.service';
import { AllUrls } from "../../../api/all_urls";
import { Resource } from "../model/resource.model";
import { employeeMapper } from "../mappers/employee.mapper";
import { toResource } from "../mappers/employee.resource.mapper";
import { EmployeeHierarchy } from "../model/employee.model";
import { AuthTokenService } from '../../../core/services/auth-token.service';
import { CurrentUserService } from './current-user.service';
import {CurrentUser} from "../model/current-user.model";

@Injectable({ providedIn: 'root' })
export class ResourceService {

  constructor(
    private apiService: ApiService,
    private authTokenService: AuthTokenService,
    private currentUserService: CurrentUserService
  ) {}

  getResources(email?: string): Observable<Resource[]> {
    console.log('🔄 ResourceService: Getting resources for email:', email);

    const cachedUser = this.currentUserService.getUserHierarchyForTeamView();

    if (cachedUser && this.isRequestedUser(cachedUser, email)) {
      console.log('✅ ResourceService: Using cached user data from CurrentUserService');
      try {
        const employee = employeeMapper.fromApi(<EmployeeHierarchy>cachedUser);
        const rootResource = toResource(employee);
        console.log('✅ ResourceService: Successfully converted cached data to Resource tree');
        return of([rootResource]);
      } catch (error) {
        console.error('❌ ResourceService: Error converting cached data:', error);
      }
    }

    console.log('🔄 ResourceService: Falling back to API call');
    const userEmail = email || this.getCurrentUserEmail();

    if (!userEmail) {
      console.error('❌ ResourceService: No user email available');
      return of([]);
    }

    const params = new HttpParams().set('email', userEmail);

    return this.apiService
      .get<EmployeeHierarchy>(AllUrls.getEmployeeOrganogramUrl(), { params })
      .pipe(
        map(response => {
          if (!response) {
            throw new Error('No response data received');
          }

          console.log('✅ ResourceService: API call successful');
          const employee = employeeMapper.fromApi(response);
          const rootResource = toResource(employee);
          return [rootResource];
        }),
        catchError(error => {
          console.error('❌ ResourceService: Error loading resources from API:', error);
          return of([]);
        })
      );
  }

  private isRequestedUser(cachedUser: CurrentUser, email?: string): boolean {
    if (!email) {
      return true;
    }
    return cachedUser.email === email;
  }
  private getCurrentUserEmail(): string | null {
    const userInfo = this.authTokenService.getUserInfo();

    if (userInfo && userInfo.email) {
      console.log('📧 ResourceService: Current user email from token:', userInfo.email);
      return userInfo.email;
    }

    console.warn('⚠️ ResourceService: No user email found in token');
    return null;
  }

}
