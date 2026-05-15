import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list-component.html'
})
export class EmployeeListComponent implements OnInit {

  employees: Employee[] = [];

  constructor(private service: EmployeeService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.getAllEmployees().subscribe(data => {
      this.employees = data;
    });
  }

  delete(id: number) {
  const confirmed = confirm('Are you sure you want to delete this employee?');

  if (!confirmed) {
    return;
  }

  this.service.deleteEmployee(id).subscribe(() => {
    this.load();
  });
}
}