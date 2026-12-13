import {Injectable,computed,inject,signal} from '@angular/core';
import {forkJoin} from 'rxjs';
import {ApiService} from './api.service';
import {AuthService} from './auth.service';
import {Budget,Expense,Goal,Income} from './models';
const sum=(a:{amount:number}[])=>a.reduce((s,x)=>s+x.amount,0);
@Injectable({providedIn:'root'})
export class FinanceService{
  private api=inject(ApiService); private auth=inject(AuthService);
  expenses=signal<Expense[]>([]); income=signal<Income[]>([]); budgets=signal<Budget[]>([]); goals=signal<Goal[]>([]);
  thisMonth=new Date().toISOString().slice(0,7);
  totalIncome=computed(()=>sum(this.income()));
  totalExpenses=computed(()=>sum(this.expenses()));
  balance=computed(()=>this.totalIncome()-this.totalExpenses());
  spentByCategory=(month:string)=>{const m:Record<string,number>={};
    this.expenses().filter(e=>e.date.startsWith(month)).forEach(e=>m[e.category]=(m[e.category]||0)+e.amount);return m;};
  load(){const id=this.auth.user()?.id; if(!id)return;
    forkJoin({e:this.api.list<Expense>('expenses',id),i:this.api.list<Income>('income',id),b:this.api.list<Budget>('budgets',id),g:this.api.list<Goal>('goals',id)})
      .subscribe(r=>{this.expenses.set(r.e);this.income.set(r.i);this.budgets.set(r.b);this.goals.set(r.g);});}
  save<T extends {id?:string}>(res:string,item:T,done?:()=>void){
    (item.id?this.api.update(res,item):this.api.add(res,item)).subscribe(()=>{this.load();done?.();});}
  remove(res:string,id:string){this.api.remove(res,id).subscribe(()=>this.load());}
}
