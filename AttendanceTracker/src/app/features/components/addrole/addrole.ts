import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { RoleService } from '../../../core/services/role.service';

@Component({
  selector: 'app-addrole',
  imports: [CommonModule,FormsModule, RouterModule],
  templateUrl: './addrole.html',
  styleUrl: './addrole.css',
})
export class Addrole {
  role={
    roleName:'',
    description:''
  }
  userCount: number = 0;
  constructor(private router:Router,private roleService:RoleService){
   
  }
  addRole() {
    this.roleService.addRole(this.role).subscribe({
      next: (res) => {
        console.log('Role added', res);
        alert('Role added successfully ✅');
        this.userCount=res.length;
        // Reset form
        this.role = { roleName: '', description: '' };
      },
      error: (err) => {
        console.error(err);
        alert('Error adding role ❌');
      }
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
