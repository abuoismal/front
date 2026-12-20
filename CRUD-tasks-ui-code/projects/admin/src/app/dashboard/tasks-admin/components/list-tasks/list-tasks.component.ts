

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AddTaskComponent } from '../add-task/add-task.component';
import { TasksService } from '../../services/tasks.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { elementAt } from 'rxjs';
import { ConfirmDeleteComponent } from '../../confirm-delete/confirm-delete.component';
import { TranslateService } from '@ngx-translate/core';
import { UsersService } from '../../../manage-users/services/users.service';

// Format a date as YYYY-MM-DD (replaces the moment dependency for this
// single use, which also removes moment from the bundle).
const formatDate = (value: Date | string): string => {
  const d = new Date(value);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};




export interface PeriodicElement {
  title: string;
  user: string;
  deadline: string;
  status: string;
}


@Component({
  selector: 'app-list-tasks',
  templateUrl: './list-tasks.component.html',
  styleUrls: ['./list-tasks.component.scss']
})
export class ListTasksComponent implements OnInit {
 displayedColumns: string[] = ['position', 'title', 'user', 'deadline', 'status', 'actions'];
  dataSource: any[] = [];
 status: any = [
  { name: this.translate.instant('tasks.InProgress'), value: 'in_progress' },
  { name: this.translate.instant('tasks.completed'), value: 'complete' },
];


    users: any[] = [
    ];
  page: any = 1;
  filteration: any = {
    page: this.page,
    limit :10,
  };
  timeoutId: any;
  total: any

  constructor(
    private Services: TasksService,
    public dialog: MatDialog,
    private spinner: NgxSpinnerService,
    private toaster: ToastrService,
    private translate: TranslateService,
    private userservise: UsersService
  ) { this.getdatafromsubject(); }

  ngOnInit(): void {
    this.getAllTasks();
    this.getusers();
  }

  getusers() {
    this.userservise.getallusersdata()
  }

getdatafromsubject() {
  this.userservise.userdata.subscribe((res: any) => {
    const data = Array.isArray(res?.data) ? res.data : [];
    this.users = this.usersmapping(data);
  });
}

usersmapping(data: any[]) {
  return data?.map(item => ({
    name: item?.username ?? 'unknown',
    id: item?._id ?? null,
  }));
}






  search(event: any) {
    this.filteration["keyword"] = event.value;
    this.page = 1;
    this.filteration['page'] = 1
    clearTimeout(this.timeoutId);
    this.timeoutId = setTimeout(() => {
      this.getAllTasks();
    }, 2000);
  }
getuser(event: any) {
  this.page = 1;
  this.filteration['page'] = 1;

  if (event.value) {
    this.filteration["userId"] = event.value;
  } else {
    delete this.filteration["userId"];
  }

  this.getAllTasks();
}


getstatus(event: any) {
  console.log('Event:', event);

  this.page = 1;
  this.filteration['page'] = 1;

  if (event.value) {
    this.filteration["status"] = event.value.trim();
  } else {
    delete this.filteration["status"];
  }

  console.log('Filteration:', this.filteration);
  this.getAllTasks();
}




  getdate(event: any, type: any) {
    this.page = 1;
    this.filteration['page'] = 1
    this.filteration[type] = formatDate(event.value)
    if(type =="todate" && this.filteration['todate'] !=="Invalid date") {
      this.getAllTasks();
    }
  }





  getAllTasks() {
    this.Services.getallTasks(this.filteration).subscribe(
      (res: any) => {
        this.dataSource = this.mappingtasks(res.tasks);
        this.total = res.totalItems;
      },

    );
  }

  mappingtasks(data: any[]) {
    return data.map((item) => ({
      ...item,
      user: item.userId?.username || 'Unknown',
    }));
  }

  updateTask(element: any) {
    const dialogRef = this.dialog.open(AddTaskComponent, {
      width: '750px',
      data: element,
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getAllTasks();
      }
    });
  }

  addTask() {
    const dialogRef = this.dialog.open(AddTaskComponent, {
      width: '750px',
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getAllTasks();
      }
    });
  }



deletetask(id: string, name?: string) {
  console.log(' deletetask called for ID:', id, 'Name:', name || 'Unknown');

  if (!id) {
    console.warn('⚠️ Cannot delete user: Invalid ID');
    this.toaster.warning('Cannot delete this user: ID is unknown');
    return;
  }

  const dialogRef = this.dialog.open(ConfirmDeleteComponent, { width: '400px' });

  dialogRef.afterClosed().subscribe((confirmed) => {
    console.log(' Dialog closed, confirmed:', confirmed);

    if (confirmed) {
      console.log(` Sending delete request for user ID: ${id}, Name: ${name || 'Unknown'}`);

      this.Services.deleteTasks(id).subscribe(
        () => {
          console.log(' Delete request successful for user ID:', id);
          this.toaster.success(`User "${name || 'Unknown'}" deleted successfully`);
          this.getAllTasks();
        },
        (err) => {
          console.error(' Error while deleting user:', err);
          this.toaster.error(`Error while deleting user "${name || 'Unknown'}"`);
        }
      );
    } else {
      console.log('Delete canceled by user');
    }
  });
}




  changepage(event: any) {
    this.page = event;
    this.filteration['page'] = event;
    this.getAllTasks();
  }

}
