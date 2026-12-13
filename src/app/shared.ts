import {Directive,Input,Pipe,PipeTransform} from '@angular/core';
@Pipe({name:'monthName',standalone:true})
export class MonthNamePipe implements PipeTransform{
  transform(v:string){return new Date(v+'-01').toLocaleDateString('en-US',{month:'long',year:'numeric'});}
}
@Directive({selector:'[appStatus]',standalone:true,
  host:{'[class.ok]':'r<0.8','[class.warn]':'r>=0.8&&r<1','[class.over]':'r>=1'}})
export class StatusDirective{@Input('appStatus') r=0;}
