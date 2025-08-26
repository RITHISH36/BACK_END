const http=require('http')
http.createServer((req,res)=>{
    if(req.url=='/home'){
        res.write('home')
    }
    else if(req.url=='/about'){
        res.write('about')
    }
    else if(req.url=='/contact'){
        res.write('contact')
    }
    else{
        res.write('page not found')
    }
    res.end();
}).listen(3000,()=>{
    console.log("server is runing")
})

