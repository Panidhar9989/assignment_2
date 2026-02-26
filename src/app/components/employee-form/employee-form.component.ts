import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit {

  id!: number;
  isEdit = false;
  isLoading = false;
  submitted = false;
  error: string = '';

  employeeForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    department: ['', Validators.required],
    salary: ['', [Validators.required, Validators.min(1000)]]
  });

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.isEdit = true;
      this.isLoading = true;
      this.error = '';
      this.service.getEmployee(this.id)
        .subscribe({
          next: (emp) => {
            this.employeeForm.patchValue({ ...emp, salary: emp.salary.toString() });
            this.isLoading = false;
          },
          error: (err) => {
            console.error('Error:', err);
            this.error = err.message || 'Failed to load employee data. Please ensure the server is running.';
            this.isLoading = false;
          }
        });
    }
  }

  submit() {
    this.submitted = true;
    if (this.employeeForm.invalid) return;

    this.isLoading = true;
    this.error = '';
    const employeeData = this.employeeForm.value as any;

    if (this.isEdit) {
      this.service.updateEmployee(this.id, employeeData)
        .subscribe({
          next: () => {
            alert('Employee updated successfully');
            this.router.navigate(['/']);
          },
          error: (err) => {
            this.error = err.message || 'Error updating employee';
            this.isLoading = false;
            console.error('Update error:', err);
          }
        });
    } else {
      this.service.addEmployee(employeeData)
        .subscribe({
          next: () => {
            alert('Employee added successfully');
            this.router.navigate(['/']);
          },
          error: (err) => {
            this.error = err.message || 'Error adding employee';
            this.isLoading = false;
            console.error('Add error:', err);
          }
        });
    }
  }

  cancel() {
    this.router.navigate(['/']);
  }
}

