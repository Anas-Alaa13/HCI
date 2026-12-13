import {PRIME} from './prime';
import {Component,effect,inject} from '@angular/core';
import {RouterLink,RouterLinkActive,RouterOutlet} from '@angular/router';
import {AuthService} from './auth.service';
import {FinanceService} from './finance.service';
@Component({selector:'app-root',standalone:true,imports:[...PRIME,RouterOutlet,RouterLink,RouterLinkActive],template:`
<nav>
  <b>💰 BudgetTracker</b>
  @if(auth.user()){
    @for(l of links;track l){<a [routerLink]="'/'+l" routerLinkActive="active">{{l}}</a>}
    <span class="sp"></span><span>{{auth.user()!.name}}</span><button pButton (click)="auth.logout()">Logout</button>
  }
</nav>
<main><router-outlet/></main>`})
export class AppComponent{
  auth=inject(AuthService); fin=inject(FinanceService);
  links=['dashboard','budgets','expenses','income','goals','reports'];
  constructor(){effect(()=>{if(this.auth.user())this.fin.load();});}
}
