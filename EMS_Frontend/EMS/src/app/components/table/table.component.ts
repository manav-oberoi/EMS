import { HttpService } from './../../services/http.service';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import {MatCardModule} from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Employee } from '../../types/employee';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [MatTableModule, MatCardModule, MatButtonModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent {
  @Input() data: any[] = [];
  @Input() displayedColumns: any[] = [];
  @Output () onEdit = new EventEmitter<any>();
  @Output () onDelete = new EventEmitter<any>();

  constructor(private readonly httpService: HttpService) {}  

  edit(rowData: any) {
    this.onEdit.emit(rowData);
  }

  delete(employee: Employee) {
    this.httpService.deleteEmployee(employee.id).subscribe(() => {
      alert('Employee deleted successfully');
      this.onDelete.emit(employee);
    });
  }
}
