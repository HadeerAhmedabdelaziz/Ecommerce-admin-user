import { Component, OnInit } from '@angular/core';

interface Order {
  id: number;
  customer: string;
  total: number;
  status: string;
}

@Component({
  selector: 'app-orders',
  standalone:false,
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {

  orders: Order[] = [
    { id: 101, customer: 'Ali', total: 250, status: 'Completed' },
    { id: 102, customer: 'Sara', total: 120, status: 'Pending' },
    { id: 103, customer: 'Omar', total: 300, status: 'Cancelled' }
  ];

  displayedColumns: string[] = ['id', 'customer', 'total', 'status', 'actions'];

  constructor() {}

  ngOnInit(): void {}
}
