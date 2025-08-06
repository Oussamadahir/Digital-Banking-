import { BankAccount } from './account';

export interface AccountOperation {
  id?: number;
  operationDate: Date;
  amount: number;
  type: string;
  description?: string;
  bankAccount?: BankAccount;
}

export interface AccountOperationDTO {
  id?: number;
  operationDate: Date;
  amount: number;
  type: string;
  description?: string;
  bankAccountId?: string;
}

export interface DebitDTO {
  accountId: string;
  amount: number;
  description: string;
}

export interface CreditDTO {
  accountId: string;
  amount: number;
  description: string;
}

export interface TransferRequestDTO {
  accountSource: string;
  accountDestination: string;
  amount: number;
  description: string;
}
