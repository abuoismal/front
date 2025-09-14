import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, NgModule } from '@angular/core';
import { environment } from 'projects/user/src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TasksService {

  constructor(
    private http: HttpClient
  ) { }

  getusertasks(userId: string, tasksParams: any) {
    let params = new HttpParams()
    Object.entries(tasksParams).forEach(([key, value]:any) => {
      params = params.append(key, value);
    })
    return this.http.get(environment.baseApi +'/tasks/user-tasks/' + userId, {params});

  }

  completetask(model: object) {
    return this.http.put(environment.baseApi + '/tasks/complete', model);
  }

  taskDetails(id: any) {
    return this.http.get(environment.baseApi + '/tasks/task/' + id);
  }
}
