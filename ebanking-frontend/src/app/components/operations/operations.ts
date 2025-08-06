import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OperationService } from '../../services/operation';
import { AccountOperation } from '../../models/operation';

@Component({
  selector: 'app-operations',
  imports: [CommonModule, FormsModule],
  templateUrl: './operations.html',
  styleUrl: './operations.css'
})
export class Operations implements OnInit {
  operations: AccountOperation[] = [];
  loading: boolean = false;
  searchKeyword: string = '';

  constructor(private operationService: OperationService) {}

  ngOnInit(): void {
    this.loadOperations();
  }

  loadOperations(): void {
    this.loading = true;
    this.operationService.getOperations().subscribe({
      next: (operations) => {
        this.operations = operations;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading operations:', error);
        this.loading = false;
      }
    });
  }

  getOperationTypeClass(type: string): string {
    return type === 'DEBIT' ? 'text-danger' : 'text-success';
  }

  getOperationTypeBadge(type: string): string {
    return type === 'DEBIT' ? 'bg-danger' : 'bg-success';
  }
}
