import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { TasksService } from '../../services/tasks.service';
import { ToastrService } from 'ngx-toastr';



@Component({
  selector: 'app-list-tasks',
  templateUrl: './list-tasks.component.html',
  styleUrls: ['./list-tasks.component.scss']
})
export class ListTasksComponent implements OnInit {
  displayedColumns: string[] = ['position', 'title', 'user' ,'deadLineDate','status', 'actions'];
  dataSource :any = [];
  tasksFilter!:FormGroup
  users:any = [
    {name:"Moahmed" , id:1},
    {name:"Ali" , id:2},
    {name:"Ahmed" , id:3},
    {name:"Zain" , id:4},
  ]

  status:any = [
    {name:"Complete" , id:1},
    {name:"In-Prossing" , id:2},
  ]
  constructor
    (public dialog: MatDialog,
    private fb: FormBuilder,
    private tasksService: TasksService,
    private toaster:ToastrService

  ) { }
  page = 1;
  userdata: any;
  selcetedstaTSus: string = 'In-Progress';
  totleItems:any=0

  ngOnInit(): void {
    this.createform(),
      this.getuserdata(),
      this.getAllTasks();

  }

  createform() {
    this.tasksFilter = this.fb.group({
      title:[''],
      userId:[''],
      fromDate:[''],
      toDate:['']
    })
  }



  getuserdata() {
     let token = JSON.stringify(localStorage.getItem('token'));
    this.userdata = JSON.parse(window.atob(token.split('.')[1]));
    console.log(this.userdata);

  }

  getAllTasks() {
    let params = {
      page: this.page,
      limit: 10,
      status: this.selcetedstaTSus
    }
    this.tasksService.getusertasks(this.userdata.userId, params).subscribe((res: any) => {
      this.dataSource = res.tasks;
      this.totleItems = res.totleItems;

    },
      error => {
      this.dataSource = [];
    })
  }

  changepage(event:any) {
    this.page = event;
    this.getAllTasks();

  }


  complete(elemet: any) {
    const Model = {
      id: elemet._id
    }
    this.tasksService.completetask(Model).subscribe((res: any) => {
      this.getAllTasks();
      this.toaster.success('Task Completed Successfully');
    })
  }

  details() {

  }

}
