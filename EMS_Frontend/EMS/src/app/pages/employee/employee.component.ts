import { Component, inject } from '@angular/core';
import { HttpService } from '../../services/http.service';
import { TableComponent } from '../../components/table/table.component';
import { Employee } from '../../types/employee';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { EmployeeFormComponent } from './employee-form/employee-form.component';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [TableComponent, MatButtonModule, MatDialogModule,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss'
})
export class EmployeeComponent {
  httpService = inject(HttpService);
  readonly dialog = inject(MatDialog);
  employeeList: Employee[] = [];
  showCols = ['id', 'name', 'email', 'phone', 'actions'];

  ngOnInit(){
    this.getLatest();
  }

  getLatest(){
    this.httpService.getEmployeesList().subscribe((res) => {
      this.employeeList = res;
    });
  }

  edit(employee: Employee) {
    let ref = this.dialog.open(EmployeeFormComponent, {
      panelClass: 'm-auto',
      data:{
        employeeId: employee.id
      }
    });
    ref.afterClosed().subscribe(result => {
      this.getLatest();
    });
  }

  delete(id: number) {
    this.httpService.deleteDepartments(id).subscribe(() => {
      alert('Employee deleted successfully!');
      this.employeeList = this.employeeList.filter(emp => emp.id !== id);
    });
  }
  
  add() {
    this.openDialog();
  }

  openDialog(): void {
    let ref = this.dialog.open(EmployeeFormComponent, {
      panelClass: 'm-auto'
    });
    ref.afterClosed().subscribe(result => {
      this.getLatest();
    });
  }
}
