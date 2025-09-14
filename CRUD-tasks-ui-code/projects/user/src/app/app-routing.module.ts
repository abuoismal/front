import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path:'',
  loadChildren: () => import(`../app/auth/dashboatd/dashboatd.module`).then(m => m.DashboatdModule)
  },
  {
    path:'auth',
  loadChildren: () => import(`./auth/auth.module`).then(m => m.AuthModule)
  },



];

@NgModule({
  imports: [RouterModule.forRoot(routes ,  { useHash: false })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
