import {PRIME} from '../prime';
import {Component,computed,inject} from '@angular/core';
import {CurrencyPipe,DatePipe} from '@angular/common';
import {FinanceService} from '../finance.service';
const PALETTE=['#0f766e','#0284c7','#d97706','#dc2626','#7c3aed','#db2777','#475569'];
@Component({standalone:true,imports:[...PRIME,CurrencyPipe,DatePipe],template:`
<h2>Dashboard</h2>
<div class="grid">
  <div class="card"><small>Total income</small><h3 class="ok">{{fin.totalIncome()|currency}}</h3></div>
  <div class="card"><small>Total expenses</small><h3 class="over">{{fin.totalExpenses()|currency}}</h3></div>
  <div class="card"><small>Balance</small><h3>{{fin.balance()|currency}}</h3></div>
</div>
<div class="grid">
  <div class="card"><h3>Spending by category (this month)</h3>
    @if(cats().length){<p-chart type="doughnut" height="220px" [data]="catChart()" [options]="pieOpts"/>}
    @else{<small>No expenses this month.</small>}</div>
  <div class="card"><h3>Income vs expenses</h3>
    @if(fin.totalIncome()||fin.totalExpenses()){<p-chart type="bar" height="220px" [data]="ioChart()" [options]="barOpts"/>}
    @else{<small>No transactions yet.</small>}</div>
  <div class="card"><h3>Savings goals</h3>
    @if(fin.goals().length){<p-chart type="bar" height="220px" [data]="goalChart()" [options]="goalOpts"/>}
    @else{<small>No goals yet.</small>}</div>
</div>
<div class="card"><h3>Recent expenses</h3><p-table [value]="recent()" styleClass="p-datatable-sm">
 <ng-template pTemplate="header"><tr><th>Date</th><th>Title</th><th>Category</th><th>Amount</th></tr></ng-template>
 <ng-template pTemplate="body" let-e><tr><td>{{e.date|date:'mediumDate'}}</td><td>{{e.title}}</td><td>{{e.category}}</td><td>{{e.amount|currency}}</td></tr></ng-template>
 <ng-template pTemplate="emptymessage"><tr><td colspan="4"><small>No expenses recorded yet.</small></td></tr></ng-template></p-table></div>`})
export class DashboardComponent{
  fin=inject(FinanceService);
  cats=computed(()=>Object.entries(this.fin.spentByCategory(this.fin.thisMonth)));
  catChart=computed(()=>({
    labels:this.cats().map(c=>c[0]),
    datasets:[{data:this.cats().map(c=>c[1]),backgroundColor:this.cats().map((_,i)=>PALETTE[i%PALETTE.length])}]
  }));
  ioChart=computed(()=>({
    labels:['Income','Expenses'],
    datasets:[{label:'Amount',data:[this.fin.totalIncome(),this.fin.totalExpenses()],backgroundColor:['#16a34a','#dc2626']}]
  }));
  goalChart=computed(()=>({
    labels:this.fin.goals().map(g=>g.name),
    datasets:[
      {label:'Saved',data:this.fin.goals().map(g=>g.saved),backgroundColor:'#16a34a'},
      {label:'Remaining',data:this.fin.goals().map(g=>Math.max(0,g.target-g.saved)),backgroundColor:'#cbd5e1'}
    ]
  }));
  pieOpts={plugins:{legend:{position:'bottom'}}};
  barOpts={plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}};
  goalOpts={indexAxis:'y',plugins:{legend:{position:'bottom'}},scales:{x:{stacked:true,beginAtZero:true},y:{stacked:true}}};
  recent=computed(()=>[...this.fin.expenses()].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5));
}
