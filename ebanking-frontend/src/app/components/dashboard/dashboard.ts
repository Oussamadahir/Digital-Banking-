import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerService } from '../../services/customer';
import { AccountService } from '../../services/account';
import { OperationService } from '../../services/operation';
import { Customer } from '../../models/customer';
import { BankAccount } from '../../models/account';
import { AccountOperation } from '../../models/operation';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  customers: Customer[] = [];
  accounts: BankAccount[] = [];
  operations: AccountOperation[] = [];
  loading: boolean = true;
  stats = {
    totalCustomers: 0,
    totalAccounts: 0,
    totalBalance: 0,
    recentOperations: 0
  };

  constructor(
    private customerService: CustomerService,
    private accountService: AccountService,
    private operationService: OperationService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;
    
    // Load customers
    this.customerService.getCustomers().subscribe({
      next: (customers) => {
        this.customers = customers;
        this.stats.totalCustomers = customers.length;
      },
      error: (error) => console.error('Error loading customers:', error)
    });

    // Load accounts
    this.accountService.getAccounts().subscribe({
      next: (accounts) => {
        this.accounts = accounts;
        this.stats.totalAccounts = accounts.length;
        this.stats.totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
      },
      error: (error) => console.error('Error loading accounts:', error)
    });

    // Load operations
    this.operationService.getOperations().subscribe({
      next: (operations) => {
        this.operations = operations.slice(0, 10); // Get last 10 operations
        this.stats.recentOperations = operations.length;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading operations:', error);
        this.loading = false;
      }
    });
  }

  getAccountType(account: BankAccount): string {
    return 'overDraft' in account ? 'Current Account' : 'Saving Account';
  }
}
