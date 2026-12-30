import {localStore,sessionStore} from './storage.js';
import {BRAND} from './config.js';
export const DAY=86400000;
export const parseDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s?Date.parse(s+'T00:00:00Z'):NaN;
export function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:BRAND.timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
export function addDays(d,n){return new Date(parseDate(d)+n*DAY).toISOString().slice(0,10);}
export const nights=(a,b)=>Math.round((parseDate(b)-parseDate(a))/DAY);
export function earliest(p){const now=new Intl.DateTimeFormat('en-GB',{timeZone:BRAND.timeZone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());return p&&now>=p.checkInEnd?addDays(today(),1):today();}
export function blocked(p){if(!p)return [];const start=7+(p.id.length%5);return [addDays(today(),start),addDays(today(),start+1),addDays(today(),start+2)];}
export function check(p,a,b,g){
 if(!a||!b||!Number.isFinite(parseDate(a))||!Number.isFinite(parseDate(b)))return 'dates';
 if(a<earliest(p))return 'past';
 if(b>addDays(today(),365))return 'length';
 const n=nights(a,b);if(n<(p?.minNights??2)||n>365)return 'length';
 if(!Number.isInteger(g)||g<1||g>16||(p&&g>p.guests))return 'guests';
 if(blocked(p).some(d=>d>=a&&d<=b))return 'blocked';
 return '';
}
export function quote(p,a,b,g,coupon=''){
 if(check(p,a,b,g))return null;
 const n=nights(a,b),subtotal=n*p.price,fee=p.fee,discount=coupon.toUpperCase()==='HOSTYOU10'?Math.round(subtotal*.10):0;
 return {n,subtotal,fee,discount,total:subtotal+fee-discount};
}
export function getFavs(){try{return JSON.parse(localStore.getItem('hostyou-favorites')||'[]').filter(x=>typeof x==='string');}catch{return [];}}
export function toggleFav(id){let f=getFavs();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];localStore.setItem('hostyou-favorites',JSON.stringify(f));return f.includes(id);}
export function getBookings(){try{return JSON.parse(sessionStore.getItem('hostyou-bookings')||'[]');}catch{return [];}}
export function addBooking(data){const code='HY-DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase();const booking={...data,code,surname:'Demo',status:'simulation'};sessionStore.setItem('hostyou-bookings',JSON.stringify([booking,...getBookings()]));return booking;}
