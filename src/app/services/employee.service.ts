import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, finalize } from 'rxjs';
import { throwError } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl = 'http://localhost:3000/employees';

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Error fetching employees:', error);
        return throwError(() => new Error('Failed to load employees. Please ensure the server is running.'));
      })
    );
  }

  getEmployee(id: number): Observable<Employee> {
    console.log('Fetching employee with id:', id);
    return this.http.get<Employee>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.error(`Error fetching employee ${id}:`, error);
        return throwError(() => new Error(`Failed to load employee. Employee ID: ${id}`));
      })
    );
  }

  addEmployee(emp: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, emp).pipe(
      catchError(error => {
        console.error('Error adding employee:', error);
        return throwError(() => new Error('Failed to add employee.'));
      })
    );
  }

  updateEmployee(id: number, emp: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.apiUrl}/${id}`, emp).pipe(
      catchError(error => {
        console.error(`Error updating employee ${id}:`, error);
        return throwError(() => new Error('Failed to update employee.'));
      })
    );
  }

  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.error(`Error deleting employee ${id}:`, error);
        return throwError(() => new Error('Failed to delete employee.'));
      })
    );
  }
}