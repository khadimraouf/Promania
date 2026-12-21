
export function isOverdue(duedate:string|number|Date):boolean{
    return new Date(duedate) < new Date() 
}