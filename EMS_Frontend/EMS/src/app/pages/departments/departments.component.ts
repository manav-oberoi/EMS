import { Component, inject } from '@angular/core';
import { HttpService } from '../../services/http.service';
import { Department } from '../../types/department';
import { MatButtonModule } from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [MatButtonModule, MatInputModule, MatFormFieldModule, FormsModule],
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.scss'
})
export class DepartmentsComponent {
  httpService = inject(HttpService);
  departments: Department[] = [];
  departName: string = '';
  isFormOpen = false;
  editId = 0;
  
  ngOnInit() {
    this.getData();
  }

  getData(){
    this.httpService.getDepartments().subscribe((res) => {
      this.departments = res;
    });
  }

  addDepartment(){
    console.log(this.departName);
    this.httpService.addDepartments(this.departName).subscribe(()=>{
      alert('data saved');
      this.isFormOpen = false;
      this.getData();
      this.editId = 0;
    })
  }

  editDepartment(department: Department){
    this.departName = department.name;
    this.isFormOpen = true;
    this.editId = department.id;
  }

  updateDepartment(){
    this.httpService.updateDepartments(this.editId, this.departName).subscribe(()=>{
      alert('data saved');
      this.isFormOpen = false;
      this.getData();
      this.editId = 0;  
    })
  }

  delete(id:number){
    this.httpService.deleteDepartments(id).subscribe(()=>{
      alert('data deleted!');
      this.isFormOpen = false;
      this.getData();
    })
  }
}
