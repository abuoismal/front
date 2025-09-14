import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TasksService } from '../../services/tasks.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-task-details',
  templateUrl: './task-details.component.html',
  styleUrls: ['./task-details.component.scss']
})
export class TaskDetailsComponent implements OnInit {


taskId: any;
taskDetails: any

constructor(
  private route: ActivatedRoute,
  private tasksService: TasksService,
  private router: Router,
  private toaster: ToastrService
) {
  this.route.paramMap.subscribe((res: any) => {
    console.log(res);
    this.taskId = res.params['id'];

  });
}
  ngOnInit(): void {
    this.thetaskDetails();
  }

thetaskDetails() {
  this.tasksService.taskDetails(this.taskId).subscribe((res: any) => {
    console.log(res);
    this.taskDetails = res.tasks;
  });
}

    complete() {
    const Model = {
      id:this.taskId
    }
    this.tasksService.completetask(Model).subscribe((res: any) => {
      this.router.navigate(['/tasks']);
      this.toaster.success('Task Completed Successfully');
    })
  }



}
