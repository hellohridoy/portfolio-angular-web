import {Injectable} from "@angular/core";
import {Observable, of} from "rxjs";
import {ResourceModel} from "../model/resource.model";

@Injectable({
  providedIn:"root"
})
export class AddResourceService {
  constructor() {
  }

  getWorkLogData(): Observable<ResourceModel[]> {
    const mockData: ResourceModel[] = [
      {
        userId:2222,
        userProfile:"assets/svg/user_1.svg",
        userName:"Sadia Afrim Rimi",
        designation:"Sr. UX Designer",
        department:"Delivery & Governance"
      },
      {
        userId:2475,
        userProfile:"assets/svg/user_2.svg",
        userName:"Sadia Khatun",
        designation:"Jr. Frontend Developer",
        department:"Frontend"
      },
      {
        userId:2365,
        userProfile:"assets/svg/user_3.svg",
        userName:"Sadia Akter",
        designation:"SQA Engineer",
        department:"Software Quality Assurance"
      }

    ];
    return of(mockData);
  }
}
