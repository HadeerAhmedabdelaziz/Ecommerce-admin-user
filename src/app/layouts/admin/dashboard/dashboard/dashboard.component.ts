import { Component, OnInit } from '@angular/core';

interface Order {
  id: number;
  customer: string;
  status: string;
  total: number;
}

@Component({
  selector: 'app-dashboard',
  standalone:false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  // بيانات وهمية للإحصائيات
  totalUsers = 125;
  totalOrders = 48;
  totalSales = 12500;

  // بيانات وهمية للجدول
  recentOrders: Order[] = [
    { id: 1234, customer: 'Ali', status: 'Completed', total: 250 },
    { id: 1235, customer: 'Sara', status: 'Pending', total: 120 },
    { id: 1236, customer: 'Omar', status: 'Cancelled', total: 300 },
  ];

  displayedColumns: string[] = ['id', 'customer', 'status', 'total'];

  constructor() { }

  ngOnInit(): void {}
}
