import { Routes } from '@angular/router';

import { EmployeeCreateComponent } from './components/employee-create-component/employee-create-component';
import { EmployeeListComponent } from './components/employee-list-component/employee-list-component';

export const routes: Routes = [
  { path: '', redirectTo: 'create', pathMatch: 'full' },
  { path: 'create', component: EmployeeCreateComponent },
  { path: 'employees', component: EmployeeListComponent }
];