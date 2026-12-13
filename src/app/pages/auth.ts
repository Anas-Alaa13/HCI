import {PRIME} from '../prime';
import {Component,inject} from '@angular/core';
import {AbstractControl,FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {AuthService} from '../auth.service';
@Component({standalone:true,imports:[...PRIME,ReactiveFormsModule,RouterLink],template:`
<form class="card auth" [formGroup]="f" (ngSubmit)="go()">
  <h2>Login</h2>
  <input pInputText formControlName="email" placeholder="Email">
  @if(f.controls.email.touched&&f.controls.email.invalid){<small class="err">Enter a valid email.</small>}
  <input pInputText type="password" formControlName="password" placeholder="Password">
  @if(f.controls.password.touched&&f.controls.password.invalid){<small class="err">Password is required (min 6 characters).</small>}
  @if(err){<small class="err">{{err}}</small>}
  <button pButton [disabled]="f.invalid">Login</button>
  <a routerLink="/register">Create an account</a>
</form>`})
export class LoginComponent{
  private fb=inject(FormBuilder); private auth=inject(AuthService); err='';
  f=this.fb.nonNullable.group({email:['',[Validators.required,Validators.email]],password:['',[Validators.required,Validators.minLength(6)]]});
  go(){const v=this.f.getRawValue();this.auth.login(v.email,v.password).subscribe({error:e=>this.err=e.message});}
}
const match=(c:AbstractControl)=>c.get('password')?.value===c.get('confirm')?.value?null:{mismatch:true};
@Component({standalone:true,imports:[...PRIME,ReactiveFormsModule,RouterLink],template:`
<form class="card auth" [formGroup]="f" (ngSubmit)="go()">
  <h2>Register</h2>
  <input pInputText formControlName="name" placeholder="Full name">
  <input pInputText formControlName="email" placeholder="Email">
  <input pInputText type="password" formControlName="password" placeholder="Password (min 6)">
  <input pInputText type="password" formControlName="confirm" placeholder="Confirm password">
  @if(f.touched&&f.invalid){<small class="err">All fields are required, email must be valid, password ≥ 6 characters and both passwords must match.</small>}
  @if(err){<small class="err">{{err}}</small>}
  <button pButton [disabled]="f.invalid">Register</button>
  <a routerLink="/login">Already have an account?</a>
</form>`})
export class RegisterComponent{
  private fb=inject(FormBuilder); private auth=inject(AuthService); err='';
  f=this.fb.nonNullable.group({name:['',Validators.required],email:['',[Validators.required,Validators.email]],
    password:['',[Validators.required,Validators.minLength(6)]],confirm:['']},{validators:match});
  go(){const {name,email,password}=this.f.getRawValue();this.auth.register(name,email,password).subscribe({error:e=>this.err=e.message});}
}
