import { NgxSpinner, Spinner } from './../../../../../../../../node_modules/ngx-spinner/lib/ngx-spinner.enum.d';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TasksService } from '../../services/tasks.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfirmationComponent } from '../confirmation/confirmation.component';
import { TranslateService } from '@ngx-translate/core';
import { UsersService } from '../../../manage-users/services/users.service';

// Format a date as YYYY-MM-DD (replaces the moment dependency for this
// single use, which also removes moment from the bundle).
const formatDate = (value: Date | string): string => {
  const d = new Date(value);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};



@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.component.html',
})
export class AddTaskComponent implements OnInit {
  newTaskForm!: FormGroup;
  fileName = '';
  fromValues: any;


  users: any[] = [


  ];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    public dialog: MatDialogRef<AddTaskComponent>,
    public matDialog: MatDialog,
    private Services: TasksService,
    private toaster: ToastrService,
    private Spinner: NgxSpinnerService,
    private translate: TranslateService,
    private userservise: UsersService
  ) { this.getdatafromsubject(); }

  ngOnInit(): void {
    this.createForm();
  }

  getdatafromsubject() {
  this.userservise.userdata.subscribe((res: any) => {
    const data = Array.isArray(res?.data) ? res.data : [];
    this.users = this.usersmapping(data);
  });
}

usersmapping(data: any[]) {
  return data.map(item => ({
    name: item?.username ?? 'unknown',
    id: item?._id ?? null,
  }));
}


  createForm() {
    this.newTaskForm = this.fb.group({
      title: [this.data?.title || '', [Validators.required, Validators.minLength(5)]],
      userId: [this.data?.userId?._id || '', Validators.required],
      image: [this.data?.image || '', Validators.required],
      description: [this.data?.description || '', Validators.required],
      deadline: [this.data?.deadline ? formatDate(this.data.deadline) : '', Validators.required],
    });
    this.fromValues = this.newTaskForm.value;
  }

  selectImage(event: any) {
    this.fileName = event.target.value;
    this.newTaskForm.get('image')?.setValue(event.target.files[0]);
  }

  createTask() {
    let model = this.prepereFormdata();
    this.Services.createTask(model).subscribe(
      (res: any) => {
        this.toaster.success('Task Created Successfully');
        this.dialog.close(true);
      },

    );
  }

  updateTask() {
    let model = this.prepereFormdata();
    this.Services.updateTask(model, this.data._id).subscribe(
      (res: any) => {
        this.toaster.success('Task updated Successfully');
        this.dialog.close(true);
      },

    );
  }

  prepereFormdata() {
    const deadlineFormatted = formatDate(this.newTaskForm.value['deadline']);
    const formdata = new FormData();

    Object.entries(this.newTaskForm.value).forEach(([key, value]: any) => {
      formdata.append(key, key === 'deadline' ? deadlineFormatted : value);
    });

    return formdata;
  }

  close() {
  let hasChanges = false;
  Object.keys(this.fromValues).forEach((item) => {
    if (JSON.stringify(this.fromValues[item]) !== JSON.stringify(this.newTaskForm.value[item])) {
      hasChanges = true;
    }
  });

  if (hasChanges) {
    const dialogRef = this.matDialog.open(ConfirmationComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dialog.close();
      }
    });
  } else {
    this.dialog.close();
  }
  }

   deletcon() {
  let hasChanges = false;
  Object.keys(this.fromValues).forEach((item) => {
    if (JSON.stringify(this.fromValues[item]) !== JSON.stringify(this.newTaskForm.value[item])) {
      hasChanges = true;
    }
  });

  if (hasChanges) {
    const dialogRef = this.matDialog.open(ConfirmationComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.dialog.close();
      }
    });
  } else {
    this.dialog.close();
  }
}


}
