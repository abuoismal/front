import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'projects/admin/src/environments/environment';
import { BehaviorSubject } from 'rxjs';


export interface changestatus {
  id: string;
  status: string;
}


@Injectable({
  providedIn: 'root'
})
export class UsersService {
  constructor(private http: HttpClient) { }
  userdata = new BehaviorSubject({});
  getallTasks(filter: any) {
    let params = new HttpParams();
    if (filter) {
      Object.entries(filter).forEach(([key, value]: any) => {
        if (value) {
          params = params.append(key, value);
        }
      });
    }
    return this.http.get(environment.baseApi + '/tasks', { params });
  }

getallusers(filter: any = {}) {
  let params = new HttpParams();

  Object.entries(filter || {}).forEach(([key, value]: any) => {
    if (value !== null && value !== undefined && value !== '') {
      params = params.append(key, value);
    }
  });

  return this.http.get(
    environment.baseApi.replace(/\/tasks$/, '/auth') + '/users/',
    { params }
  );
}

  deleteuser(id: string) {
    return this.http.delete(environment.baseApi.replace(/\/tasks$/, '/auth')+'/user/' + id);
  }

  changestatus(model: changestatus) {
    return this.http.put(environment.baseApi.replace(/\/tasks$/, '/auth')+ '/user-status', model);
  }

  getallusersdata(Model?:any) {

    this.getallusers(Model).subscribe((res: any) => {
      this.userdata.next({
        data: res.users,
        totalitem: res.totalitem
      });
    }

    )
  }
}
