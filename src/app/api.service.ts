import {Injectable} from '@angular/core';
import {addDoc,collection,deleteDoc,doc,getDocs,query,setDoc,where} from 'firebase/firestore';
import {Observable,from,map} from 'rxjs';
import {db} from './firebase.config';
/** Generic Firestore CRUD used by FinanceService (collections: expenses, income, budgets, goals). */
@Injectable({providedIn:'root'})
export class ApiService{
  list<T>(r:string,userId:string):Observable<T[]>{
    return from(getDocs(query(collection(db,r),where('userId','==',userId)))).pipe(
      map(s=>s.docs.map(d=>({...d.data(),id:d.id}) as T)));}
  add<T>(r:string,b:T):Observable<T>{
    const {id,...data}=b as any;
    return from(addDoc(collection(db,r),data)).pipe(map(ref=>({...b,id:ref.id})));}
  update<T extends {id?:string}>(r:string,b:T):Observable<T>{
    const {id,...data}=b as any;
    return from(setDoc(doc(db,r,id),data)).pipe(map(()=>b));}
  remove(r:string,id:string){return from(deleteDoc(doc(db,r,id)));}
}
