import {PRIME} from '../prime';
import {Component,inject} from '@angular/core';
import {CurrencyPipe,DatePipe} from '@angular/common';
import {FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms';
import {FinanceService} from '../finance.service';
import {AuthService} from '../auth.service';
import {Income} from '../models';
@Component({standalone:true,imports:[...PRIME,ReactiveFormsModule,CurrencyPipe,DatePipe],template:`
<h2>Income</h2>
<form class="card row" [formGroup]="f" (ngSubmit)="save()">
  <input pInputText formControlName="source" placeholder="Source (e.g. Salary)">
  <input pInputText type="number" formControlName="amount" placeholder="Amount">
  <input pInputText type="date" formControlName="date">
  <button pButton [disabled]="f.invalid">{{id?'Update':'Add'}}</button>
  @if(f.touched&&f.invalid){<small class="err">Source, amount (&gt; 0) and date are required.</small>}
</form>
<p-table [value]="fin.income()" [paginator]="true" [rows]="8" styleClass="p-datatable-sm">
 <ng-template pTemplate="header"><tr><th pSortableColumn="date">Date</th><th>Source</th><th pSortableColumn="amount">Amount</th><th></th></tr></ng-template>
 <ng-template pTemplate="body" let-i><tr><td>{{i.date|date:'mediumDate'}}</td><td>{{i.source}}</td><td>{{i.amount|currency}}</td>
  <td><button pButton icon="pi pi-pencil" (click)="edit(i)"></button> <button pButton severity="danger" icon="pi pi-trash" (click)="fin.remove('income',i.id)"></button></td></tr></ng-template>
</p-table>`})
export class IncomeComponent{
  fin=inject(FinanceService); private auth=inject(AuthService); private fb=inject(FormBuilder); id?:string;
  f=this.fb.nonNullable.group({source:['',Validators.required],amount:[0,[Validators.required,Validators.min(0.01)]],date:[new Date().toISOString().slice(0,10),Validators.required]});
  edit(i:Income){this.id=i.id;this.f.patchValue(i);}
  save(){this.fin.save<Income>('income',{...this.f.getRawValue(),id:this.id,userId:this.auth.user()!.id!},()=>{this.id=undefined;this.f.reset({source:'',amount:0,date:new Date().toISOString().slice(0,10)});});}
}
