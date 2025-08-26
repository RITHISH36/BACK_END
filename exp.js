const express=require('express')
const exp=express()
const controller=require('./controller')

data=[];
exp.use(express.json())

exp.post('/post',(req,res)=>{
    console.log('enter into insertdata')
    let isduplicate=controller.checkisduplicate(req.body.rollno)
    if(!isduplicate){
        console.log('no duplicate found')
    data.push(req.body)
    console.log('data :',data)
    res.send('data inserted')}
    else{
        console.log('data is duplicate')
        res.end('it is duplicate')
    }
})
exp.get('/getallstudents',controller.getspeficstudents)
exp.delete('/delete',controller.deletespeficstudent)
exp.put('/put',controller.edittheitem)
exp.get('/paramscheck/:id',(req,res)=>{
    console.log(req.params.id)
    res.send('params checked')
})
exp.get('/querycheck',(req,res)=>{
    console.log(req.query);
    res.send('query params checked')
})

exp.listen(3000)