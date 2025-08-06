import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccountOperation, AccountOperationDTO } from '../models/operation';

@Injectable({
  providedIn: 'root'
})
export class OperationService {
  private apiUrl = 'http://localhost:8085/api/operations';

  constructor(private http: HttpClient) { }

  getOperations(): Observable<AccountOperation[]> {
    return this.http.get<AccountOperation[]>(this.apiUrl);
  }

  getOperation(id: number): Observable<AccountOperation> {
    return this.http.get<AccountOperation>(`${this.apiUrl}/${id}`);
  }

  getAccountOperations(accountId: string): Observable<AccountOperation[]> {
    return this.http.get<AccountOperation[]>(`${this.apiUrl}/account/${accountId}`);
  }

  getCustomerOperations(customerId: number): Observable<AccountOperation[]> {
    return this.http.get<AccountOperation[]>(`${this.apiUrl}/customer/${customerId}`);
  }
}
