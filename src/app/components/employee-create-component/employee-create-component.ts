import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-create-component.html'
})
export class EmployeeCreateComponent {

  employee: Employee = {
    firstName: '',
    lastName: '',
    email: ''
  };

  constructor(
    private service: EmployeeService,
    private router: Router
  ) {}

  save() {
    this.service.createEmployee(this.employee).subscribe(() => {
      alert('Employee Created');

      this.employee = {
        firstName: '',
        lastName: '',
        email: ''
      };

      this.router.navigate(['/employees']);
    });
  }
}