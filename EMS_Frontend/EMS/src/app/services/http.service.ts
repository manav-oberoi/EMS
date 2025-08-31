import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Department } from '../types/department';
import { Employee } from '../types/employee';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  http = inject(HttpClient);
  constructor() { }

  getDepartments(){
    return this.http.get<Department[]>(environment.Url + '/api/Department');
  }

  addDepartments(name: string){
    return this.http.post(environment.Url + '/api/Department',{name: name});
  }

  updateDepartments(id: number, name: string){
    return this.http.put(environment.Url + '/api/Department/' + id, {name: name});
  }

  deleteDepartments(id: number){
    return this.http.delete(environment.Url + '/api/Department/' + id);
  }

  getEmployeesList(){
    return this.http.get<Employee[]>(environment.Url + '/api/Employee');
  }

  addEmployee(employee: Employee){
    return this.http.post(environment.Url + '/api/Employee', employee);
  }

  getEmployeeById(id: number){
    return this.http.get<Employee>(environment.Url + '/api/Employee/' + id);
  }

  updateEmployee(id: number, employee: Employee){
    return this.http.put(environment.Url + '/api/Employee/' + id, employee);
  }

  deleteEmployee(id: number){
    return this.http.delete(environment.Url + '/api/Employee/' + id);
  }
}
