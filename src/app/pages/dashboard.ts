import {PRIME} from '../prime';
import {Component,computed,inject} from '@angular/core';
import {CurrencyPipe,DatePipe,PercentPipe} from '@angular/common';
import {FinanceService} from '../finance.service';
@Component({standalone:true,imports:[...PRIME,CurrencyPipe,DatePipe,PercentPipe],template:`
<h2>Dashboard</h2>
<div class="grid">
  <div class="card"><small>Total income</small><h3 class="ok">{{fin.totalIncome()|currency}}</h3></div>
  <div class="card"><small>Total expenses</small><h3 class="over">{{fin.totalExpenses()|currency}}</h3></div>
  <div class="card"><small>Balance</small><h3>{{fin.balance()|currency}}</h3></div>
</div>
<div class="grid">
  <div class="card"><h3>Spending by category (this month)</h3>
    @for(c of cats();track c[0]){<div class="bar"><span>{{c[0]}} · {{c[1]|currency}}</span><i [style.width.%]="c[1]/max()*100"></i></div>}
    @empty{<small>No expenses this month.</small>}</div>
  <div class="card"><h3>Income vs expenses</h3>
    <div class="bar"><span>Income</span><i class="g" [style.width.%]="fin.totalIncome()/top()*100"></i></div>
    <div class="bar"><span>Expenses</span><i class="r" [style.width.%]="fin.totalExpenses()/top()*100"></i></div></div>
  <div class="card"><h3>Savings goals</h3>
    @for(g of fin.goals();track g.id){<div class="bar"><span>{{g.name}} · {{g.saved/g.target|percent}}</span><i class="g" [style.width.%]="g.saved/g.target*100"></i></div>}
    @empty{<small>No goals yet.</small>}</div>
</div>
<div class="card"><h3>Recent expenses</h3><p-table [value]="recent()" styleClass="p-datatable-sm">
 <ng-template pTemplate="body" let-e><tr><td>{{e.date|date:'mediumDate'}}</td><td>{{e.title}}</td><td>{{e.category}}</td><td>{{e.amount|currency}}</td></tr></ng-template></p-table></div>`})
export class DashboardComponent{
  fin=inject(FinanceService);
  cats=computed(()=>Object.entries(this.fin.spentByCategory(this.fin.thisMonth)));
  max=computed(()=>Math.max(1,...this.cats().map(c=>c[1])));
  top=computed(()=>Math.max(1,this.fin.totalIncome(),this.fin.totalExpenses()));
  recent=computed(()=>[...this.fin.expenses()].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5));
}
