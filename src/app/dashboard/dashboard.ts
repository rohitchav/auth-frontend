import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // 👈 ADD THIS

@Component({
  selector: 'app-dashboard',
  standalone: true,
   imports: [CommonModule,RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {

  constructor(private router: Router) {}

  // ===== LOGOUT =====
  logout() {
    console.log("Logout clicked");
    localStorage.removeItem("token");
    this.router.navigate(['/']);
  }

  // ===== SIDEBAR =====
  isSidebarCollapsed = false;

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  // ===== MENU =====
  activeMenu = 'Dashboard';

menuItems = [
  { name: 'Dashboard', icon: 'bi bi-speedometer2', route: '/dashboard' },
  { name: 'Products', icon: 'bi bi-box-seam', route: '/dashboard/products' }, // 👈 FIXED
  { name: 'Inventory', icon: 'bi bi-archive' },
  { name: 'Sales', icon: 'bi bi-cart-check' },
  { name: 'Customers', icon: 'bi bi-people' },
  { name: 'Suppliers', icon: 'bi bi-truck' },
  { name: 'Purchases', icon: 'bi bi-bag' },
  { name: 'Reports', icon: 'bi bi-bar-chart' }
];

  setActive(item: any) {
    this.activeMenu = item.name;
     if (item.route) {
    this.router.navigate([item.route]); 
  }
  }
  username: string | null = '';

ngOnInit() {
  this.username = localStorage.getItem("username");
}

  // ===== DASHBOARD CARDS =====
  dashboardCards = [
    { title: 'Total Products', value: 120, icon: 'bi bi-box' },
    { title: 'Customers', value: 45, icon: 'bi bi-people' },
    { title: 'Sales Today', value: '₹8,500', icon: 'bi bi-currency-rupee' }
  ];

}