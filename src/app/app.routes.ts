import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { EmployeeComponent } from './employee/employee.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    { path: 'about', component: AboutComponent },
    { path: 'employee', component: EmployeeComponent },
    { path: 'home', component: HomeComponent },
    { path: '', component: HomeComponent },
];
