import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BankAccount, BankAccountDTO, CurrentBankAccount, SavingBankAccount } from '../models/account';
import { DebitDTO, CreditDTO, TransferRequestDTO } from '../models/operation';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private apiUrl = 'http://localhost:8085/accounts';

  constructor(private http: HttpClient) { }

  getAccounts(): Observable<BankAccount[]> {
    return this.http.get<BankAccount[]>(this.apiUrl);
  }

  getAccount(id: string): Observable<BankAccount> {
    return this.http.get<BankAccount>(`${this.apiUrl}/${id}`);
  }

  getCustomerAccounts(customerId: number): Observable<BankAccount[]> {
    return this.http.get<BankAccount[]>(`${this.apiUrl}/customer/${customerId}`);
  }

  createCurrentAccount(customerId: number, initialBalance: number, overDraft: number): Observable<CurrentBankAccount> {
    return this.http.post<CurrentBankAccount>(`${this.apiUrl}/current-account`, {
      customerId,
      initialBalance,
      overDraft
    });
  }

  createSavingAccount(customerId: number, initialBalance: number, interestRate: number): Observable<SavingBankAccount> {
    return this.http.post<SavingBankAccount>(`${this.apiUrl}/saving-account`, {
      customerId,
      initialBalance,
      interestRate
    });
  }

  debit(debitDTO: DebitDTO): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/debit`, debitDTO);
  }

  credit(creditDTO: CreditDTO): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/credit`, creditDTO);
  }

  transfer(transferRequest: TransferRequestDTO): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/transfer`, transferRequest);
  }

  getAccountHistory(accountId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${accountId}/operations`);
  }
}
