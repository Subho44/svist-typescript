let trainername :string = "subhojit";
let expr :number = 8;
let checktainer : boolean = true;

console.log(trainername,expr,checktainer);

let skills:string[] = ["react","node","express"];
console.log(skills);

interface Student{
    id:number;
    name:string;
    course:string,
    isactive:boolean
}

const s1: Student = {
    id:1,
    name:"raj",
    course:"mern",
    isactive:true,

};
console.log(s1);

function add(a:number,b:number) :number {
    return a+b;
}
console.log(add(56,45));