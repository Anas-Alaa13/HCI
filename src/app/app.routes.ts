import {Routes} from '@angular/router';
import {authGuard} from './auth.service';
import {LoginComponent,RegisterComponent} from './pages/auth';
import {DashboardComponent} from './pages/dashboard';
import {BudgetsComponent} from './pages/budgets';
import {ExpensesComponent} from './pages/expenses';
import {IncomeComponent} from './pages/income';
import {GoalsComponent} from './pages/goals';
import {ReportsComponent} from './pages/reports';
export const routes:Routes=[
  {path:'login',component:LoginComponent},{path:'register',component:RegisterComponent},
  {path:'dashboard',component:DashboardComponent,canActivate:[authGuard]},
  {path:'budgets',component:BudgetsComponent,canActivate:[authGuard]},
  {path:'expenses',component:ExpensesComponent,canActivate:[authGuard]},
  {path:'income',component:IncomeComponent,canActivate:[authGuard]},
  {path:'goals',component:GoalsComponent,canActivate:[authGuard]},
  {path:'reports',component:ReportsComponent,canActivate:[authGuard]},
  {path:'',pathMatch:'full',redirectTo:'dashboard'},{path:'**',redirectTo:'dashboard'}];
