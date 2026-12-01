export interface EventItem { id:string; t:string; cat:string; g:string[]; date:string; h:string; v:string; r:string; p:number; acc:string[]; code:string; owner?:string; active?:boolean; until?:string; off?:number[]; [key:string]:unknown }
export const normalize = (value:string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').trim();
export const curitibaToday = () => new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export const diffDays = (date:string, today=curitibaToday()) => Math.round((Date.parse(`${date}T12:00:00-03:00`)-Date.parse(`${today}T12:00:00-03:00`))/86400000);
export function matchesQuery(e:Pick<EventItem,'t'|'v'|'r'|'g'|'cat'>, q:string, category:string) { return normalize([e.t,e.v,e.r,e.cat,category,...e.g].join(' ')).includes(normalize(q)); }
export function eligible(e:EventItem, today=curitibaToday()) { return e.active!==false && (e.until ? e.until>=today : e.date>=today); }
