const http = require('http');
const { json } = require('stream/consumers');
let data = [];
http.createServer((req, res) => {
    if (req.method == 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk
        })

        req.on('end', () => {
            let finaldata = JSON.parse(body)
            data.push(finaldata)
            console.log(data)
            res.statusCode = 200
            res.end('data is insert')
        });
    }
    if (req.method == 'GET') {
        // res.statusCode=200
        // res.end(JSON.stringify(data))
        if(req.url=='/getstudentbyid'){
        let body = '';
        req.on('data', chunk => {
            body += chunk
        })
        req.on('end', () => {
            if (body) {
                let finaldata = JSON.parse(body)
                if (finaldata.rollno) {
                    let result = data.find(s => s.rollno === finaldata.rollno)
                    res.end(JSON.stringify(result || {}));

                }
            }
           
            
        })
}
else {
                res.end(JSON.stringify(data))}

}
     
    if (req.method == 'DELETE') {
        let body = ''
        req.on('data', chunk => {
            body += chunk
        })
        req.on('end', () => {
            let finaldata = JSON.parse(body)
            if (finaldata.rollno) {
                let result = data.findIndex(s => s.rollno === finaldata.rollno)
                data.splice(result, 1);
                console.log(data)
                res.end('data delete')
            }
            else{
                res.end("no data")
            }
        })
    }
if(req.method=='PUT'){
let body=''
req.on('data',chunk=>{
    body+=chunk
})

req.on('end',()=>{
    let finaldata=JSON.parse(body)
    let index=data.findIndex(s=>s.rollno===finaldata.rollno)
    data[index]=finaldata
    console.log(data)
    res.end('data edited')
})

}

    // res.end('serverend')
}).listen(3000)