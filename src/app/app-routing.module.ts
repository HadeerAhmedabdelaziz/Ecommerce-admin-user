import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthResolver } from './auth/store/auth.resolver';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'admin',
    loadChildren: () =>
      import('./layouts/admin/admin.module').then(m => m.AdminModule),
    resolve: { auth: AuthResolver },
    data: { role: 'admin' }
  },
  {
    path: 'customer',
    loadChildren: () =>
      import('./layouts/customer/customer.module').then(m => m.CustomerModule),
    resolve: { auth: AuthResolver },
    data: { role: 'customer' }
  },
  { path: '**', redirectTo: 'auth/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
