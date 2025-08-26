const express=require('express')
const mongoose=require('mongoose')
const app=express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(()=>console.log("connected"))
.catch(err=>console.log("db is not connected",err));

const studentschema=new mongoose.Schema({
    name:String,
    age:Number,
    dept:String,
    rollno:String
})

const student=mongoose.model('student',studentschema);

app.post('/insert',async(req,res)=>{
    const {name,age,dept,rollno}=req.body
    const newstudent=new student({name,age,dept,rollno})
    try{
        await newstudent.save();
        res.status(200).send('student is inserted')
    }
    catch(erorr){
        res.status(400).send('error is inserting')
    }
})

app.get('/getallstudents',async(req,res)=>{
    try{
        const data=await student.find();
        res.status(200).send(data)
    }
    catch(erorr){
        res.status(400).send("error in get")
    }
})

app.get('/getstudentsbyid',async(req,res)=>{
    try{
        const {rollno}=req.body
        const data=await student.findOne({rollno});
        if(data){ 
        res.status(200).send(data)}
        else{
            res.status(404).send("data not found")
        }
    }
    catch(erorr){
        res.status(400).send("error in get")
    }
})

app.delete('/deletebyrollno',async(req,res)=>{
    const {rollno}=req.body
    //by using findoneanddelete it return the data name itself 
    const deleteone=await student.deleteOne({rollno})
    try{
    if(deleteone.deletedCount>0){
        res.status(200).send('student deleted')
    }
    else{
        res.status(200).send('students not deleted')
    }}
    catch(error){
        res.status(400).send('erorr in the delete')
    }
})

app.delete('/paramscheck/:rollno',async(req,res)=>{
    const {rollno}=req.params
    try{
const deleteOne=await student.findOneAndDelete({rollno})
if(deleteOne){
    res.status(200).send("data deleted")
}
else{
    res.status(404).send('not found data')
}
    }
    catch(erorr){
        res.status(400).send('err in parama delete')
    }
})
app.post('/querycheck',async(req,res)=>{
    const{name,age,dept,rollno}=req.query
    const newstudent=new student({name,age,dept,rollno})
    try{
        await newstudent.save();
        res.status(200).send('data inserted')
    }
    catch(error){
        res.status(400).send('error in data insert')
    }
})

app.put('/updatechanges',async(req,res)=>{
    const {name,age,dept,rollno}=req.body;
    try{
        const updatestudent=await student.findOneAndUpdate(
            {rollno},
            {name,dept,age},
            {new:true}
        )
        if(updatestudent){
            res.status(200).send("student update")
        }
        else{
            res.status(404).send('student not updated')
        }
    }
    catch(erorr){
        res.status(500).send("error in updating student")
    }
})

app.listen(3000)