import { BankAccount } from './account';

export interface Customer {
  id?: number;
  name: string;
  email: string;
  birthDate?: Date;
  bankAccounts?: BankAccount[];
}

export interface CustomerDTO {
  id?: number;
  name: string;
  email: string;
  birthDate?: Date;
}
