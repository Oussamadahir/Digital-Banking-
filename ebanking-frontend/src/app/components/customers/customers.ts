import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../services/customer';
import { AuthService } from '../../services/auth';
import { Customer, CustomerDTO } from '../../models/customer';

@Component({
  selector: 'app-customers',
  imports: [CommonModule, FormsModule],
  templateUrl: './customers.html',
  styleUrl: './customers.css'
})
export class Customers implements OnInit {
  customers: Customer[] = [];
  filteredCustomers: Customer[] = [];
  newCustomer: CustomerDTO = { name: '', email: '' };
  editingCustomer: Customer | null = null;
  searchKeyword: string = '';
  loading: boolean = false;
  showAddForm: boolean = false;
  showEditForm: boolean = false;

  constructor(
    private customerService: CustomerService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading = true;
    this.customerService.getCustomers().subscribe({
      next: (customers) => {
        this.customers = customers;
        this.filteredCustomers = customers;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading customers:', error);
        this.loading = false;
      }
    });
  }

  searchCustomers(): void {
    if (!this.searchKeyword.trim()) {
      this.filteredCustomers = this.customers;
      return;
    }

    this.customerService.searchCustomers(this.searchKeyword).subscribe({
      next: (customers) => {
        this.filteredCustomers = customers;
      },
      error: (error) => {
        console.error('Error searching customers:', error);
      }
    });
  }

  addCustomer(): void {
    if (!this.newCustomer.name || !this.newCustomer.email) {
      return;
    }

    this.customerService.createCustomer(this.newCustomer).subscribe({
      next: (customer) => {
        this.customers.push(customer);
        this.filteredCustomers = this.customers;
        this.newCustomer = { name: '', email: '' };
        this.showAddForm = false;
      },
      error: (error) => {
        console.error('Error adding customer:', error);
      }
    });
  }

  editCustomer(customer: Customer): void {
    this.editingCustomer = { ...customer };
    this.showEditForm = true;
  }

  updateCustomer(): void {
    if (!this.editingCustomer) return;

    this.customerService.updateCustomer(this.editingCustomer.id!, {
      name: this.editingCustomer.name,
      email: this.editingCustomer.email
    }).subscribe({
      next: (updatedCustomer) => {
        const index = this.customers.findIndex(c => c.id === updatedCustomer.id);
        if (index !== -1) {
          this.customers[index] = updatedCustomer;
          this.filteredCustomers = this.customers;
        }
        this.editingCustomer = null;
        this.showEditForm = false;
      },
      error: (error) => {
        console.error('Error updating customer:', error);
      }
    });
  }

  deleteCustomer(customerId: number): void {
    if (confirm('Are you sure you want to delete this customer?')) {
      this.customerService.deleteCustomer(customerId).subscribe({
        next: () => {
          this.customers = this.customers.filter(c => c.id !== customerId);
          this.filteredCustomers = this.filteredCustomers.filter(c => c.id !== customerId);
        },
        error: (error) => {
          console.error('Error deleting customer:', error);
        }
      });
    }
  }

  cancelEdit(): void {
    this.editingCustomer = null;
    this.showEditForm = false;
  }

  showAddCustomerForm(): void {
    this.showAddForm = true;
    this.showEditForm = false;
  }
}
