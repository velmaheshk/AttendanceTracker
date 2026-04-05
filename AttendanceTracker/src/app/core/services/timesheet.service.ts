import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TimesheetService {

  private apiUrl = 'https://localhost:7126/api/Attendance';

  constructor(private http: HttpClient) {}

  addAttendance(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}