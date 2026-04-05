import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../../../core/services/user.service';
import { UserDetailsService } from '../../../core/services/userdetails.service';

export interface UserDetails {
  userID: number;
  fullName: string;
  dob: string;
  gender: string;
  phoneNumber: string;
  address: string;
  department: string;
  year: number;
}

@Component({
  selector: 'app-adduser',
  imports: [RouterModule, CommonModule, FormsModule],
  standalone: true,
  templateUrl: './adduser.html',
  styleUrl: './adduser.css',
})
export class Adduser {
  user = {
    userName: '',
    passwordHash: '',
    email: '',
    roleID: 1
  };

  userDetails: UserDetails[] = [{
    userID: 7,
    fullName: '',
    dob: '',
    gender: '',
    phoneNumber: '',
    address: '',
    department: '',
    year: 0
  }];
userCount: number = 10;
  constructor(private router: Router, private userService: UserService, private service: UserDetailsService) { }

  addUser() {

    if (!this.user.userName || !this.user.email || this.user.roleID <= 0) {
      alert('Please fill all fields properly');
      return;
    }

    const payload = {
      userName: this.user.userName,
      passwordHash: this.user.passwordHash,
      email: this.user.email,
      roleID: this.user.roleID,
      userDetails: this.userDetails
    };
  
    console.log('Sending:', payload);

    this.userService.addUser(payload).subscribe({
      next: () => {
        alert('User + Details added ✅');
      },
      error: (err) => {
        console.error('UserDetails Error:', err.error);
        alert('Error saving UserDetails ❌');
      }
    });
  }

logout() {
   localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

}
