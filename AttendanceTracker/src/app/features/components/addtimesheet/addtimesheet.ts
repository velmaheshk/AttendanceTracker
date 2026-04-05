import { Component, Injectable } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TimesheetService } from '../../../core/services/timesheet.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-addtimesheet',
  imports: [RouterModule,FormsModule,CommonModule],
  templateUrl: './addtimesheet.html',
  styleUrl: './addtimesheet.css',
  standalone:true,
})
@Injectable({
  providedIn: 'root'
})
export class Addtimesheet {

   attendance = {
    userId: 7,
    date: '',
    status: '',
    course: '',
    recordedBy: 1
  };
 
 private apiUrl = 'https://localhost:7126/api/Attendance';
userCount: number = 0;
  constructor(private router:Router,private http: HttpClient,private attendananceService:TimesheetService) {}

 addAttendance() {
    this.attendananceService.addAttendance(this.attendance).subscribe({
      next: (res) => {
        console.log('Saved', res);
        alert('Attendance added successfully ✅');
        this.userCount=res.length;
        // Reset form
        this.attendance = {
          userId: 7,
          date: '',
          status: '',
          course: '',
          recordedBy: 1
        };
      },
      error: (err) => {
        console.error(err);
        alert('Error saving attendance ❌');
      }
    });
  }

  logout() {
  localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
