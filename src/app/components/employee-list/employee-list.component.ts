import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { FilterPipe } from '../../pipes/filter.pipe';
import { BadgeComponent } from '../../../shared/badge/badge.component/badge.component.component';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterPipe, BadgeComponent, RouterModule, HttpClientModule],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  employees: Employee[] = [];
  searchText: string = '';

  constructor(private service: EmployeeService, private router: Router) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.service.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }

  deleteEmployee(id: number) {
    if (confirm('Delete employee?')) {
      this.service.deleteEmployee(id).subscribe(() => {
        this.loadEmployees();
      });
    }
  }

  edit(id: number) {
    this.router.navigate(['/edit', id]);
  }

  detail(id: number) {
    this.router.navigate(['/detail', id]);
  }
}