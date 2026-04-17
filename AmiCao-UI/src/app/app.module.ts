import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { MenuComponent } from './components/menu/menu.component';
import { UserDashboardComponent } from './pages/user-dashboard/user-dashboard.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ManageUsersComponent } from './admin/manage-users/manage-users.component';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { MainAdminPageComponent } from './admin/main-admin-page/main-admin-page.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import {HTTP_INTERCEPTORS, HttpClient, HttpClientModule} from "@angular/common/http";
import { HttpInterceptorService } from './services/http-interceptor/http-interceptor.service';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import { ConfirmRegisterComponent } from './pages/confirm-register/confirm-register.component';
import { AccessDeniedComponent } from './pages/access-denied/access-denied.component';
import { DoarPetComponent } from './pages/doarpet/doarpet.component';
import { NgToastModule } from 'ng-angular-popup';
import { DialogComponent } from './services/modal/dialog/dialog.component';
import { ConfirmarboxComponent } from './services/modal/confirmar/confirmarbox/confirmarbox.component';
import { DialogLogadoComponent } from './services/modal/dialogLogado/dialogLogado.component';
import { EncontrarpetComponent } from './pages/encontrarpet/encontrarpet.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    MenuComponent,
    UserDashboardComponent,
    ProfileComponent,
    ManageUsersComponent,
    MainPageComponent,
    MainAdminPageComponent,
    AdminDashboardComponent,
    ConfirmRegisterComponent,
    AccessDeniedComponent,
    DoarPetComponent,
    DialogComponent,
    ConfirmarboxComponent,
    DialogLogadoComponent,
    EncontrarpetComponent
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    NgToastModule,
    ReactiveFormsModule,

  ],
  providers: [
    HttpClient,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpInterceptorService,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
