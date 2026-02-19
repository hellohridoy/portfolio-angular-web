import {ApiService} from "./api.service";
import {Router} from "@angular/router";
import {AllUrls} from "../../api/all_urls";
import {Injectable, PLATFORM_ID, Inject} from '@angular/core';
import {KeyCloak} from "../models/keycloak";
import {environment} from "../../../environments/environment";

export interface User {
  id: number;
  email: string;
  name: string;
  role?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  keycloak: KeyCloak = environment.keyCloak;

  constructor(
    private apiService: ApiService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {

  }

  login() {
    this.apiService.get(AllUrls.getLoginUrl()).subscribe(res => {
      console.log(res);
    });

    console.log(`BaseUrl: ${this.apiService.getBaseUrl()}`);
  }
}
