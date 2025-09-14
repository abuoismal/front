import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { changestatus, UsersService } from '../../services/users.service';
import { ToastrService } from 'ngx-toastr';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';

export interface PeriodicElement {
  name: string;
  email: string;
  assignedTasks: number;

}


@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  displayedColumns: string[] = ['position', 'name', 'email' ,'tasksAssigned', 'actions'];
  dataSource : any=[];
  constructor(
    private service: UsersService,
    private toaster: ToastrService,
    private dialog: MatDialog
  ) { this.getdatafromsubject(); }
  page = 1;
  totalitem: any;

  ngOnInit(): void {
    this.getusers();
  }

  getusers() {
    const Model = {
      page: this.page,
      limit: 10,
      name:''
    }
    this.service.getallusersdata(Model);
  }

  getdatafromsubject() {
    this.service.userdata.subscribe((res: any) => {
      this.dataSource = res.data;
      this.totalitem = res.totalitem;
    });
  }




changepage(event: any) {
    this.page = event;
    this.getusers();
}

  deleteuser(id: string, index: number) {
  if (this.dataSource[index].status === 'Active' || this.dataSource[index].assignedTasks > 0) {
    this.toaster.error('User cannot be deleted as they have assigned tasks');
  } else {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Are you sure you want to delete this user?' }
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.service.deleteuser(id).subscribe((res: any) => {
          this.toaster.success('User Deleted Successfully');
          this.page = 1;
          this.getusers();
        });
      }
    });
  }
}


  changestatus(status: string, id: string, index: number) {
    const model : changestatus = {
      id: id,
      status
    }
    if (this.dataSource[index].assignedTasks > 0) {
      this.toaster.error('User status cannot be changed as they have assigned tasks');
    } else {
      this.service.changestatus(model).subscribe((res: any) => {
        this.toaster.success('User Status Changed Successfully');
        this.page = 1;
        this.getusers();
      })
    }


  }
}
