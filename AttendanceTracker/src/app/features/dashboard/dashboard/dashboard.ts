import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../../core/services/user.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

export interface User {
  id: number;
  userName: string;
  email: string;
  gender: string;
  roleName: string;
  phoneNumber: string;
}
@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  standalone: true
})


export class Dashboard implements OnInit {
  username: string = '';
userCount: number = 0;
  users: any[] = [];
  userForm!: FormGroup;
  isEdit = false;
  selectedId: number = 0;
  // constructor(private authService: AuthService) {
  //   this.username = this.authService.getUsername(); // from token
  // }
  constructor(private fb: FormBuilder, private router: Router, private userService: UserService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.loadUsers();
    this.userForm = this.fb.group({
      userName: [''],
      email: [''],
      gender: [''],
      roleName: [''],
      phoneNumber: ['']
    });
  }

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (res) => {
        console.log(res);
        this.users = res;
        this.userCount = this.users.length;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  submit() {
    if (this.isEdit) {
      this.userService.updateUser(this.selectedId, this.userForm.value)
        .subscribe(() => {
          this.loadUsers();
          this.reset();
          this.cdr.detectChanges();
        });
    } else {
      this.userService.addUser(this.userForm.value)
        .subscribe(() => {
          this.loadUsers();
          this.reset();
          this.cdr.detectChanges();
        });
    }
  }

  edit(user: any) {
    this.userForm.patchValue(user);
    this.isEdit = true;
    this.selectedId = user.id;
  }

  delete(id: number) {

    this.userService.deleteUser(id).subscribe({
      next: () => {
        alert('User deleted ✅');
        this.loadUsers(); // refresh list
      },
      error: (err) => {
        console.error(err);
        alert('Delete failed ❌');
      }
    });
  }


  view(user: any) {
    alert(`
User Name: ${user.userName}
Email: ${user.email}
Full Name: ${user.userDetails?.[0]?.fullName}
Department: ${user.userDetails?.[0]?.department}
  `);
  }
  reset() {
    this.userForm.reset();
    this.isEdit = false;
  }
  logout() {
    // this.userForm.logout();
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
