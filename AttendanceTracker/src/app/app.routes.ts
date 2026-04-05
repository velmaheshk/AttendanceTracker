import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login/login';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { Adduser } from './features/components/adduser/adduser';
import { Addtimesheet } from './features/components/addtimesheet/addtimesheet';
import { Addrole } from './features/components/addrole/addrole';

export const routes: Routes = [
    {path:'dashboard',component:Dashboard},
     {path:'login',component:Login},
    {path:'dashboard',component:Dashboard},
    {path:'adduser',component:Adduser},
    {path:'addtimesheet',component:Addtimesheet},
    {path:'addrole',component:Addrole}
        
];

