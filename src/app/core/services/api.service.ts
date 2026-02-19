import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "../../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl: string = environment.apiUrl || '';


  constructor(private http: HttpClient) {
  }
  get<T>(endpoint: string, options?: { params?: HttpParams }): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`, options);
  }
  post<T>(endpoint: string, data: any, options?: { params?: HttpParams }): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, data,options);
  }

  put<T>(endpoint: string, data: any, options?: { params?: HttpParams }): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}`, data,options);
  }

  patch<T>(endpoint: string, data: any, options?: { params?: HttpParams }): Observable<T> {
    return this.http.patch<T>(`${this.baseUrl}/${endpoint}`, data,options);
  }

  delete<T>(endpoint: string, options?: { params?: HttpParams }): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}`,options);
  }

  getDataFromJsonFile<T>(filePath: string, options?: { params?: HttpParams }): Observable<T> {
    return this.http.get<T>(filePath,options);
  }

  getBaseUrl(): string {
    return this.baseUrl;
  }
}
