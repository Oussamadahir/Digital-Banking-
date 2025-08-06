import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../services/account';
import { OperationService } from '../../services/operation';
import { AuthService } from '../../services/auth';
import { BankAccount } from '../../models/account';
import { AccountOperation, DebitDTO, CreditDTO, TransferRequestDTO } from '../../models/operation';

@Component({
  selector: 'app-accounts',
  imports: [CommonModule, FormsModule],
  templateUrl: './accounts.html',
  styleUrl: './accounts.css'
})
export class Accounts implements OnInit {
  accounts: BankAccount[] = [];
  selectedAccount: BankAccount | null = null;
  accountOperations: AccountOperation[] = [];
  searchAccountId: string = '';
  loading: boolean = false;
  operationsLoading: boolean = false;
  
  // Operation form
  operationType: 'DEBIT' | 'CREDIT' | 'TRANSFER' = 'DEBIT';
  operationAmount: number = 0;
  operationDescription: string = '';
  transferAccountId: string = '';
  
  // Account creation
  showCreateAccountForm: boolean = false;
  accountType: 'current' | 'saving' = 'current';
  newAccount: any = {
    customerId: null,
    initialBalance: 0,
    param: 0
  };
  
  // Pagination
  currentPage: number = 0;
  pageSize: number = 5;
  totalPages: number = 0;

  constructor(
    private accountService: AccountService,
    private operationService: OperationService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadAccounts();
  }

  loadAccounts(): void {
    this.loading = true;
    this.accountService.getAccounts().subscribe({
      next: (accounts) => {
        this.accounts = accounts;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading accounts:', error);
        this.loading = false;
      }
    });
  }

  searchAccount(): void {
    if (!this.searchAccountId.trim()) {
      this.selectedAccount = null;
      this.accountOperations = [];
      return;
    }

    this.accountService.getAccount(this.searchAccountId).subscribe({
      next: (account) => {
        this.selectedAccount = account;
        this.loadAccountOperations(account.id!);
      },
      error: (error) => {
        console.error('Error searching account:', error);
        this.selectedAccount = null;
        this.accountOperations = [];
      }
    });
  }

  loadAccountOperations(accountId: string): void {
    this.operationsLoading = true;
    this.operationService.getAccountOperations(accountId).subscribe({
      next: (operations) => {
        this.accountOperations = operations;
        this.operationsLoading = false;
      },
      error: (error) => {
        console.error('Error loading account operations:', error);
        this.operationsLoading = false;
      }
    });
  }

  // Account creation methods
  showCreateCurrentAccount(): void {
    this.accountType = 'current';
    this.showCreateAccountForm = true;
    this.resetNewAccount();
  }

  showCreateSavingAccount(): void {
    this.accountType = 'saving';
    this.showCreateAccountForm = true;
    this.resetNewAccount();
  }

  createAccount(): void {
    if (this.accountType === 'current') {
      this.accountService.createCurrentAccount(
        this.newAccount.customerId,
        this.newAccount.initialBalance,
        this.newAccount.param
      ).subscribe({
        next: (account) => {
          this.accounts.push(account);
          this.cancelCreateAccount();
          this.loadAccounts(); // Refresh the list
        },
        error: (error) => {
          console.error('Error creating current account:', error);
          alert('Error creating current account');
        }
      });
    } else {
      this.accountService.createSavingAccount(
        this.newAccount.customerId,
        this.newAccount.initialBalance,
        this.newAccount.param
      ).subscribe({
        next: (account) => {
          this.accounts.push(account);
          this.cancelCreateAccount();
          this.loadAccounts(); // Refresh the list
        },
        error: (error) => {
          console.error('Error creating saving account:', error);
          alert('Error creating saving account');
        }
      });
    }
  }

  cancelCreateAccount(): void {
    this.showCreateAccountForm = false;
    this.resetNewAccount();
  }

  resetNewAccount(): void {
    this.newAccount = {
      customerId: null,
      initialBalance: 0,
      param: 0
    };
  }

  performOperation(): void {
    if (!this.selectedAccount || this.operationAmount <= 0) {
      return;
    }

    switch (this.operationType) {
      case 'DEBIT':
        this.performDebit();
        break;
      case 'CREDIT':
        this.performCredit();
        break;
      case 'TRANSFER':
        this.performTransfer();
        break;
    }
  }

  private performDebit(): void {
    const debitDTO: DebitDTO = {
      accountId: this.selectedAccount!.id!,
      amount: this.operationAmount,
      description: this.operationDescription
    };

    this.accountService.debit(debitDTO).subscribe({
      next: () => {
        this.refreshAccountData();
        this.resetOperationForm();
      },
      error: (error) => {
        console.error('Error performing debit:', error);
        alert('Error performing debit operation');
      }
    });
  }

  private performCredit(): void {
    const creditDTO: CreditDTO = {
      accountId: this.selectedAccount!.id!,
      amount: this.operationAmount,
      description: this.operationDescription
    };

    this.accountService.credit(creditDTO).subscribe({
      next: () => {
        this.refreshAccountData();
        this.resetOperationForm();
      },
      error: (error) => {
        console.error('Error performing credit:', error);
        alert('Error performing credit operation');
      }
    });
  }

  private performTransfer(): void {
    if (!this.transferAccountId.trim()) {
      alert('Please enter destination account ID');
      return;
    }

    const transferDTO: TransferRequestDTO = {
      accountSource: this.selectedAccount!.id!,
      accountDestination: this.transferAccountId,
      amount: this.operationAmount,
      description: this.operationDescription
    };

    this.accountService.transfer(transferDTO).subscribe({
      next: () => {
        this.refreshAccountData();
        this.resetOperationForm();
      },
      error: (error) => {
        console.error('Error performing transfer:', error);
        alert('Error performing transfer operation');
      }
    });
  }

  private refreshAccountData(): void {
    if (this.selectedAccount) {
      this.searchAccount();
    }
  }

  private resetOperationForm(): void {
    this.operationAmount = 0;
    this.operationDescription = '';
    this.transferAccountId = '';
    this.operationType = 'DEBIT';
  }

  getOperationTypeClass(type: string): string {
    return type === 'DEBIT' ? 'text-danger' : 'text-success';
  }

  getAccountType(account: BankAccount): string {
    return 'overDraft' in account ? 'Current Account' : 'Saving Account';
  }
}
