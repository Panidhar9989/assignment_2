import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { BadgeComponent } from '../../../shared/badge/badge.component/badge.component.component';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, HttpClientModule, BadgeComponent],
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.css']
})
export class EmployeeDetailComponent implements OnInit {

  employee!: Employee;
  isLoading = true;
  employeeId!: number;
  error: string = '';

  constructor(
    private route: ActivatedRoute,
    private service: EmployeeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.employeeId = this.route.snapshot.params['id'];
    if (!this.employeeId) {
      this.error = 'Invalid employee ID';
      this.isLoading = false;
      return;
    }
    this.loadEmployee();
  }

  loadEmployee() {
    this.isLoading = true;
    this.error = '';
    this.service.getEmployee(this.employeeId).subscribe({
      next: (data) => {
        this.employee = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.error = err.message || 'Failed to load employee data. Please ensure the server is running on http://localhost:3000';
        this.isLoading = false;
      }
    });
  }

  edit() {
    this.router.navigate(['/edit', this.employeeId]);
  }

  delete() {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.service.deleteEmployee(this.employeeId).subscribe({
        next: () => {
          alert('Employee deleted successfully');
          this.router.navigate(['/']);
        },
        error: (err) => {
          alert(err.message || 'Error deleting employee');
        }
      });
    }
  }

  back() {
    this.router.navigate(['/']);
  }
}

