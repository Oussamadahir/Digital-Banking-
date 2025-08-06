import { Customer, CustomerDTO } from './customer';
import { AccountOperation } from './operation';

export interface BankAccount {
  id?: string;
  balance: number;
  createdAt?: Date;
  status?: string;
  customer?: Customer;
  accountOperations?: AccountOperation[];
}

export interface CurrentBankAccount extends BankAccount {
  overDraft: number;
}

export interface SavingBankAccount extends BankAccount {
  interestRate: number;
}

export interface BankAccountDTO {
  id?: string;
  balance: number;
  createdAt?: Date;
  status?: string;
  customerDTO?: CustomerDTO;
  type?: string;
  overDraft?: number;
  interestRate?: number;
}
