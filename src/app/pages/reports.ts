import {PRIME} from '../prime';
import {Component,computed,inject,signal} from '@angular/core';
import {CurrencyPipe,PercentPipe} from '@angular/common';
import {FinanceService} from '../finance.service';
import {MonthNamePipe,StatusDirective} from '../shared';
@Component({standalone:true,imports:[...PRIME,CurrencyPipe,PercentPipe,MonthNamePipe,StatusDirective],template:`
<h2>Reports <button pButton (click)="print()">Print / Save PDF</button></h2>
<div class="card"><h3>Income vs Expenses</h3><table>
  <tr><th>Month</th><th>Income</th><th>Expenses</th><th>Net</th></tr>
  @for(m of months();track m.month){<tr><td>{{m.month|monthName}}</td><td>{{m.inc|currency}}</td><td>{{m.exp|currency}}</td>
    <td [class.ok]="m.inc-m.exp>=0" [class.over]="m.inc-m.exp<0">{{m.inc-m.exp|currency}}</td></tr>}
  @empty{<tr><td colspan="4"><small>No income or expenses recorded yet.</small></td></tr>}</table></div>
<div class="card"><div class="row" style="justify-content:space-between"><h3>Budget Variance – {{month()|monthName}}</h3>
  <input pInputText type="month" [value]="month()" (change)="month.set($any($event.target).value)"></div>
  <table><tr><th>Category</th><th>Limit</th><th>Spent</th><th>Variance</th></tr>
  @for(v of variance();track v.category){<tr [appStatus]="v.spent/v.limit"><td>{{v.category}}</td><td>{{v.limit|currency}}</td><td>{{v.spent|currency}}</td>
    <td>{{v.limit-v.spent|currency}}</td></tr>}
  @empty{<tr><td colspan="4"><small>No budgets set for {{month()|monthName}}.</small></td></tr>}</table></div>
<div class="card"><h3>Savings Progress</h3>
  @for(g of fin.goals();track g.id){<div>{{g.name}}: {{g.saved|currency}} / {{g.target|currency}} ({{g.saved/g.target|percent}})</div>}
  @empty{<small>No goals yet.</small>}</div>`})
export class ReportsComponent{
  fin=inject(FinanceService); month=signal(this.fin.thisMonth); print=()=>window.print();
  months=computed(()=>{const ms=new Set([...this.fin.income(),...this.fin.expenses()].map(x=>x.date.slice(0,7)));
    return [...ms].sort().reverse().map(month=>({month,
      inc:this.fin.income().filter(i=>i.date.startsWith(month)).reduce((s,i)=>s+i.amount,0),
      exp:this.fin.expenses().filter(e=>e.date.startsWith(month)).reduce((s,e)=>s+e.amount,0)}));});
  variance=computed(()=>{const sp=this.fin.spentByCategory(this.month());
    return this.fin.budgets().filter(b=>b.month===this.month()).map(b=>({category:b.category,limit:b.limit,spent:sp[b.category]||0}));});
}
