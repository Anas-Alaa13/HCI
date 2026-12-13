import {PRIME} from '../prime';
import {Component,computed,inject,signal} from '@angular/core';
import {CurrencyPipe,PercentPipe} from '@angular/common';
import {FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms';
import {FinanceService} from '../finance.service';
import {AuthService} from '../auth.service';
import {StatusDirective,MonthNamePipe} from '../shared';
import {Budget,CATEGORIES} from '../models';
@Component({standalone:true,imports:[...PRIME,ReactiveFormsModule,CurrencyPipe,PercentPipe,StatusDirective,MonthNamePipe],template:`
<h2>Monthly Budget – {{month()|monthName}}</h2>
<input pInputText type="month" [value]="month()" (change)="month.set($any($event.target).value)">
<div class="grid">
  <div class="card"><small>Income this month</small><h3>{{income()|currency}}</h3></div>
  <div class="card"><small>Allocated</small><h3>{{allocated()|currency}}</h3></div>
  <div class="card"><small>Unallocated</small><h3 [class.over]="income()-allocated()<0">{{income()-allocated()|currency}}</h3></div>
</div>
<form class="card row" [formGroup]="f" (ngSubmit)="save()">
  <p-dropdown formControlName="category" [options]="cats"/>
  <input pInputText type="number" formControlName="limit" placeholder="Monthly limit">
  <button pButton [disabled]="f.invalid">{{id?'Update':'Set budget'}}</button>
  @if(f.touched&&f.invalid){<small class="err">Limit must be greater than 0.</small>}
</form>
@for(b of rows();track b.id){
  <div class="card" [appStatus]="b.spent/b.limit">
    <b>{{b.category}}</b> — {{b.spent|currency}} of {{b.limit|currency}} ({{b.spent/b.limit|percent}})
    <p-progressBar [value]="min(b.spent/b.limit*100)" [showValue]="false"/>
    <button pButton (click)="edit(b)">Edit</button> <button pButton (click)="fin.remove('budgets',b.id!)">Delete</button>
  </div>}`})
export class BudgetsComponent{
  fin=inject(FinanceService); private auth=inject(AuthService); private fb=inject(FormBuilder);
  cats=CATEGORIES; id?:string; month=signal(this.fin.thisMonth); min=(n:number)=>Math.min(100,n);
  income=computed(()=>this.fin.income().filter(i=>i.date.startsWith(this.month())).reduce((s,i)=>s+i.amount,0));
  list=computed(()=>this.fin.budgets().filter(b=>b.month===this.month()));
  allocated=computed(()=>this.list().reduce((s,b)=>s+b.limit,0));
  rows=computed(()=>{const sp=this.fin.spentByCategory(this.month());return this.list().map(b=>({...b,spent:sp[b.category]||0}));});
  f=this.fb.nonNullable.group({category:[CATEGORIES[0]],limit:[0,[Validators.required,Validators.min(1)]]});
  edit(b:Budget){this.id=b.id;this.f.patchValue(b);}
  save(){this.fin.save<Budget>('budgets',{...this.f.getRawValue(),id:this.id,month:this.month(),userId:this.auth.user()!.id!},()=>{this.id=undefined;this.f.reset({category:CATEGORIES[0],limit:0});});}
}
