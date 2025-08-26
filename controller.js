data=[];
function deletespeficstudent(req,res){
    console.log('enter into delete')
    const rollno=req.body.rollno
    const student=data.findIndex(student=>student.rollno===rollno)
    if(student!==-1){
    data.splice(student,1)
    res.send('data deleted')
    console.log(data)
}
else{
    res.status(404).send("student not found")
}

}
function getspeficstudents(req,res){
    console.log('entered into getspeficstudents')
    const rollno=req.body.rollno
    const student=data.find(student=>student.rollno===rollno)
    if(student){
        console.log('[sucess]studentfound')
        res.status(200).send(student)
    }
    else{
        console.log('[error] not found')
        res.status(404).send('not found')
    }
}
function checkisduplicate(rollno){
    console.log('entered into the duplicate check')
    for(let i of data){
        if(i.rollno===rollno){
            return true;
        }
    }
}

function edittheitem(req,res){
    const rollno=req.body.rollno
    let student=data.findIndex(student=>student.rollno===rollno)
    data[student]=req.body
    res.send('edited data')
    console.log(data)

}

module.exports={getspeficstudents,deletespeficstudent,checkisduplicate,edittheitem}