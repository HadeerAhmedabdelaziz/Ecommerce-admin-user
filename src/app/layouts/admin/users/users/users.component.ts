import { Component, OnInit } from '@angular/core';

interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-users',
  standalone:false,
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {

  users: User[] = [
    { id: 1, username: 'Ali', email: 'ali@example.com', role: 'customer' },
    { id: 2, username: 'Sara', email: 'sara@example.com', role: 'admin' },
    { id: 3, username: 'Omar', email: 'omar@example.com', role: 'customer' }
  ];

  displayedColumns: string[] = ['id', 'username', 'email', 'role', 'actions'];

  constructor() {}

  ngOnInit(): void {}
}
