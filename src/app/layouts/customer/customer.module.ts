import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerLayoutComponent } from './customer-layout/customer-layout.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import { AdminRoutingModule } from '../admin/admin-routing.module';
import { CustomerRoutingModule } from './customer-routing.module';


@NgModule({
  declarations: [CustomerLayoutComponent],
  imports: [
     CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    CustomerRoutingModule
  ]
})
export class CustomerModule { }
