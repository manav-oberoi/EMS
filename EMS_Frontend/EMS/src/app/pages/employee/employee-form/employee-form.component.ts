import { Component, inject, Input } from '@angular/core';
import {
  FormBuilder,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import {
  MatNativeDateModule,
  provideNativeDateAdapter,
} from '@angular/material/core';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardTitle } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { NgClass } from '@angular/common';
import { Department } from '../../../types/department';
import { HttpService } from '../../../services/http.service';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogConfig,
  MatDialogRef,
} from '@angular/material/dialog';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatRadioModule,
    MatButtonModule,
    MatSelectModule,
    MatCard,
    MatCardTitle,
    MatIcon,
    NgClass,
  ],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.scss',
  providers: [provideNativeDateAdapter()],
})
export class EmployeeFormComponent {
  fb = inject(FormBuilder);
  @Input() employeeId!: number;
  httpservice = inject(HttpService);
  dialogRef = inject(MatDialogRef<EmployeeFormComponent>);
  data = inject<EmployeeFormComponent>(MAT_DIALOG_DATA);

  ngOnInit() {
    this.httpservice.getDepartments().subscribe((res) => {
      this.departments = res;
    });
    console.log('here', this.data);
    this.empData();
  }

  empData() {
    if (this.data.employeeId) {
      this.httpservice
        .getEmployeeById(this.data.employeeId)
        .subscribe((res) => {
          console.log(res);
          this.employeeForm.patchValue(res as any);
          this.employeeForm.get('gender')?.disable();
          this.employeeForm.get('doj')?.disable();
          this.employeeForm.get('dob')?.disable();
        });
    }
  }

  departments: Department[] = [
    { id: 1, name: 'HR' },
    { id: 2, name: 'IT' },
    { id: 3, name: 'Finance' },
  ];

  employeeForm = this.fb.group({
    id: [0],
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    gender: [1, Validators.required],
    departmentId: ['', Validators.required],
    jobTitle: ['', Validators.required],
    dob: [null, Validators.required],
    doj: [null, Validators.required],
    lastWorkingDay: [null],
  });

  onSubmit() {
    if (this.data.employeeId) {
      let value: any = this.employeeForm.value;
      this.httpservice
        .updateEmployee(this.data.employeeId, value)
        .subscribe((res) => {
          alert('Employee updated successfully!');
          // this.employeeForm.reset();
          this.dialogRef.close();
        });
    } else {
      let value: any = this.employeeForm.value;
      this.httpservice.addEmployee(value).subscribe((res) => {
        alert('Employee added successfully!');
        // this.employeeForm.reset();
        this.dialogRef.close();
      });
    }
  }
}
