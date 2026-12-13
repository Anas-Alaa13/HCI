import {PRIME} from '../prime';
import {Component,inject} from '@angular/core';
import {CurrencyPipe,DatePipe,PercentPipe} from '@angular/common';
import {FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms';
import {FinanceService} from '../finance.service';
import {AuthService} from '../auth.service';
import {Goal} from '../models';
@Component({standalone:true,imports:[...PRIME,ReactiveFormsModule,CurrencyPipe,DatePipe,PercentPipe],template:`
<h2>Financial Goals</h2>
<form class="card row" [formGroup]="f" (ngSubmit)="save()">
  <input pInputText formControlName="name" placeholder="Goal (e.g. Vacation)">
  <input pInputText type="number" formControlName="target" placeholder="Target amount">
  <input pInputText type="number" formControlName="saved" placeholder="Saved so far">
  <input pInputText type="date" formControlName="deadline">
  <button pButton [disabled]="f.invalid">{{id?'Update':'Add goal'}}</button>
  @if(f.touched&&f.invalid){<small class="err">Name, target (&gt; 0) and deadline are required.</small>}
</form>
@for(g of fin.goals();track g.id){
  <div class="card"><b>{{g.name}}</b> — {{g.saved|currency}} / {{g.target|currency}} ({{g.saved/g.target|percent}}) · due {{g.deadline|date:'mediumDate'}}
    <p-progressBar [value]="min(g.saved/g.target*100)" [showValue]="false"/>
    <button pButton (click)="add(g,100)">+100</button> <button pButton (click)="edit(g)">Edit</button> <button pButton (click)="fin.remove('goals',g.id!)">Delete</button></div>}`})
export class GoalsComponent{
  fin=inject(FinanceService); private auth=inject(AuthService); private fb=inject(FormBuilder); id?:string;
  min=(n:number)=>Math.min(100,n);
  f=this.fb.nonNullable.group({name:['',Validators.required],target:[0,[Validators.required,Validators.min(1)]],saved:[0,[Validators.min(0)]],deadline:['',Validators.required]});
  add(g:Goal,n:number){this.fin.save<Goal>('goals',{...g,saved:g.saved+n});}
  edit(g:Goal){this.id=g.id;this.f.patchValue(g);}
  save(){this.fin.save<Goal>('goals',{...this.f.getRawValue(),id:this.id,userId:this.auth.user()!.id!},()=>{this.id=undefined;this.f.reset({name:'',target:0,saved:0,deadline:''});});}
}
