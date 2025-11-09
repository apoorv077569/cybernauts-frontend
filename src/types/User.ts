export interface User {
    id:string,
    username:string,
    age:number,
    hobbies:string[];
    friends:string[];
    createdAt:string,
    popularityScore:number,
}

export interface Relationship {
    source:string;
    target:string;
}