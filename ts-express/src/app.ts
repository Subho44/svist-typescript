import express ,{Request,Response} from "express";

const app =express();
const PORT = 6700;

app.use(express.json());

//interface

interface Student {
    id:number;
    name:string;
    course:string;
}


let students: Student[] = [
    {id:1,name:"raj",course:"mern"},
     {id:2,name:"rahul",course:"mean"},

]
app.get("/",(req:Request,res:Response)=>{
  res.send("api is working");
});
//all students
app.get('/api/students',(req:Request,res:Response)=>{
    res.status(200).json({
        data:students,
        total:students.length,

    });

});
//singel student
app.get("/api/students/:id", (req:Request,res:Response)=>{
 const id = Number(req.params.id);
const student = students.find(x=>x.id === id);
res.status(200).json({
        data:student,

    });
});
//student add
app.post('/api/students',(req:Request,res:Response)=>{
    const {name,course} = req.body;
    const newstudent :Student = {
        id:students.length +1,
        name,
        course
    };
    students.push(newstudent);
    res.status(200).json({
        data:newstudent,
        message:"student register successfully"
        

    });

});


app.listen(PORT,()=>{
    console.log("server is running port 6700");
})