import {PRIME} from '../prime';
import {Component,computed,inject,signal} from '@angular/core';
import {CurrencyPipe,DatePipe} from '@angular/common';
import {FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms';
import {FinanceService} from '../finance.service';
import {AuthService} from '../auth.service';
import {CATEGORIES,Expense} from '../models';
@Component({standalone:true,imports:[...PRIME,ReactiveFormsModule,CurrencyPipe,DatePipe],template:`
<h2>Expenses</h2>
<form class="card row" [formGroup]="f" (ngSubmit)="save()">
  <input pInputText formControlName="title" placeholder="Title">
  <p-dropdown formControlName="category" [options]="cats"/>
  <input pInputText type="number" formControlName="amount" placeholder="Amount">
  <input pInputText type="date" formControlName="date">
  <label><input type="checkbox" formControlName="recurring"> Recurring</label>
  <button pButton [disabled]="f.invalid">{{id?'Update':'Add'}}</button>
  @if(f.touched&&f.invalid){<small class="err">Title, amount (&gt; 0) and date are required.</small>}
</form>
<select [value]="filter()" (change)="filter.set($any($event.target).value)">
  <option value="">All categories</option>@for(c of cats;track c){<option>{{c}}</option>}</select>
<p-table [value]="shown()" [paginator]="true" [rows]="8" styleClass="p-datatable-sm">
 <ng-template pTemplate="header"><tr><th pSortableColumn="date">Date</th><th pSortableColumn="title">Title</th><th>Category</th><th pSortableColumn="amount">Amount</th><th>Recurring</th><th></th></tr></ng-template>
 <ng-template pTemplate="body" let-e><tr><td>{{e.date|date:'mediumDate'}}</td><td>{{e.title}}</td><td>{{e.category}}</td><td>{{e.amount|currency}}</td><td>{{e.recurring?'🔁':''}}</td>
  <td><button pButton icon="pi pi-pencil" (click)="edit(e)"></button> <button pButton severity="danger" icon="pi pi-trash" (click)="fin.remove('expenses',e.id)"></button></td></tr></ng-template>
</p-table>`})
export class ExpensesComponent{
  fin=inject(FinanceService); private auth=inject(AuthService); private fb=inject(FormBuilder);
  cats=CATEGORIES; id?:string; filter=signal('');
  shown=computed(()=>this.fin.expenses().filter(e=>!this.filter()||e.category===this.filter()));
  f=this.fb.nonNullable.group({title:['',Validators.required],category:[CATEGORIES[0]],amount:[0,[Validators.required,Validators.min(0.01)]],
    date:[new Date().toISOString().slice(0,10),Validators.required],recurring:[false]});
  edit(e:Expense){this.id=e.id;this.f.patchValue(e);}
  save(){this.fin.save<Expense>('expenses',{...this.f.getRawValue(),id:this.id,userId:this.auth.user()!.id!},()=>{this.id=undefined;this.f.reset({category:CATEGORIES[0],date:new Date().toISOString().slice(0,10),amount:0,recurring:false,title:''});});}
}
