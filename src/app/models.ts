export interface User{id:string;name:string;email:string}
export interface Expense{id?:string;userId:string;title:string;category:string;amount:number;date:string;recurring:boolean}
export interface Income{id?:string;userId:string;source:string;amount:number;date:string}
export interface Budget{id?:string;userId:string;month:string;category:string;limit:number}
export interface Goal{id?:string;userId:string;name:string;target:number;saved:number;deadline:string}
export const CATEGORIES=['Housing','Food','Transport','Health','Entertainment','Education','Other'];
