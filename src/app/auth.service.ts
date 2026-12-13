import {Injectable,inject,signal} from '@angular/core';
import {CanActivateFn,Router} from '@angular/router';
import {User as FUser,createUserWithEmailAndPassword,onAuthStateChanged,signInWithEmailAndPassword,signOut,updateProfile} from 'firebase/auth';
import {catchError,from,switchMap,tap,throwError} from 'rxjs';
import {auth} from './firebase.config';
import {User} from './models';
const MSG:Record<string,string>={'auth/invalid-credential':'Invalid email or password','auth/email-already-in-use':'Email is already registered','auth/weak-password':'Password is too weak'};
const fail=(e:any)=>throwError(()=>new Error(MSG[e.code]||e.message));
@Injectable({providedIn:'root'})
export class AuthService{
  private router=inject(Router);
  user=signal<User|null>(null);
  /** resolves once Firebase has restored (or not) the saved session */
  ready=new Promise<void>(res=>onAuthStateChanged(auth,u=>{this.map(u);res();}));
  private map(u:FUser|null){this.user.set(u?{id:u.uid,name:u.displayName||u.email||'',email:u.email||''}:null);}
  private done(u:FUser){this.map(u);this.router.navigate(['/dashboard']);}
  login(email:string,password:string){
    return from(signInWithEmailAndPassword(auth,email,password)).pipe(tap(c=>this.done(c.user)),catchError(fail));}
  register(name:string,email:string,password:string){
    return from(createUserWithEmailAndPassword(auth,email,password)).pipe(
      switchMap(c=>from(updateProfile(c.user,{displayName:name})).pipe(tap(()=>this.done(c.user)))),catchError(fail));}
  logout(){signOut(auth).then(()=>{this.user.set(null);this.router.navigate(['/login']);});}
}
export const authGuard:CanActivateFn=async()=>{
  const a=inject(AuthService),r=inject(Router);
  await a.ready;
  return a.user()?true:r.createUrlTree(['/login']);
};
