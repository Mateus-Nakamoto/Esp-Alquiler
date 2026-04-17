import { NgModule } from "@angular/core";
import { RouterModule, Routes } from '@angular/router';
import {LoginComponent} from "./pages/login/login.component";
import {RegisterComponent} from "./pages/register/register.component";
import {UserDashboardComponent} from "./pages/user-dashboard/user-dashboard.component";
import {MainPageComponent} from "./pages/main-page/main-page.component";
import {ProfileComponent} from "./pages/profile/profile.component";
import {ManageUsersComponent} from "./admin/manage-users/manage-users.component";
import {MainAdminPageComponent} from "./admin/main-admin-page/main-admin-page.component";
import {AdminDashboardComponent} from "./admin/admin-dashboard/admin-dashboard.component";
import {ConfirmRegisterComponent} from "./pages/confirm-register/confirm-register.component";
import {TokenGuardService} from "./services/guard/token-guard/token-guard.service";
import {AdminGuardService} from "./services/guard/admin-guard/admin-guard.service";
import {AccessDeniedComponent} from "./pages/access-denied/access-denied.component";
import { DoarPetComponent } from './pages/doarpet/doarpet.component';
import { EncontrarpetComponent } from "./pages/encontrarpet/encontrarpet.component";

const routes: Routes = [
  {
    path: '',
    redirectTo: 'encontrarpet',
    pathMatch:'full',
  },
  {
    path: 'confirm-register',
    component: ConfirmRegisterComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'encontrarpet',
    component: EncontrarpetComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },
  {
    path: 'access-denied',
    component: AccessDeniedComponent
  },
  {
    path: 'user',
    component: MainPageComponent,
    canActivate: [TokenGuardService],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: UserDashboardComponent
      },
      {
        path: 'profile',
        component: ProfileComponent
      },
      {
        path: 'doarpet',
        component: DoarPetComponent
      },
      {
        path: 'doarpet/:idAddress',
        component: DoarPetComponent
      },
    ]
  },
  {
    path: 'admin',
    component: MainAdminPageComponent,
    canActivate: [TokenGuardService, AdminGuardService],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'customers',
        component: ManageUsersComponent
      },
      {
        path: 'dashboard',
        component: AdminDashboardComponent
      },
      {
        path: 'profile',
        component: ProfileComponent
      },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
