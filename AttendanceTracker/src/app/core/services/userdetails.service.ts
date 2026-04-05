import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserDetailsService {

  private apiUrl = 'https://localhost:7126/api/UserDetails';

  constructor(private http: HttpClient) {}

  addUserDetails(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}