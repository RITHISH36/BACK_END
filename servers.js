const http = require('http')
let data = [];
http.createServer((req, res) => {
    if (req.method == 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk
        });

        req.on('end', () => {
            let finaldata = JSON.parse(body)
            data.push(finaldata)
            res.statusCode = 200
            console.log(data)
            res.end('data is imserted')
        });
    }

    if (req.method =='GET') {
        let body = ''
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
            else {
                res.end(JSON.stringify(data))
            }


        })
    }

    if(req.method=='DELETE'){
       let body=''
       req.on('data',chunk=>{
        body+=chunk
       })
       req.on('end',()=>{
        if(body){
            let parse=JSON.parse(body)
            if(parse.rollno){
                let result=data.indexOf(s=>s.rollno===prase.rollno)
                data.splice(result,1)
                console.log(data)
                res.end('The data is deleted')

            }
        }
       })
    }

}).listen(3000, () => {
    console.log('this is runing on http://localhost.3000')
})