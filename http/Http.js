// const http=require('http')
// http.createServer((request,response)=>{
//     response.write('hello wrl');
//     response.end()
// }).listen(3001)

// console.log("success")
// const http = require('http')

// http.createServer((request, response) => {
//     if (request.url === "/") {
//         response.write("hello")
//     } 
//     else if (request.url === "/about") {
//         response.write("about Page")
//     } 
//     else {
//         response.write("err")
//     }

//     response.end()
// }).listen(3000)





// http.createServer((req,res)=>{
//     const path=req.url
//     const method=req.method
//     console.log(path,method)

//     if(path.includes("/abc") && method=='GET')
//     {
//         res.write("home page")
//         res.end()
//     }
//     else{
//         res.write("Contact Page")
//         res.end()
//     }
// }).listen(9000)


//  const http=require("http")
//  http.createServer((request,response)=>{
//     response.write("hello")
//     response.end()
//  }).listen(3000)


const http=require("http")

http.createServer((req,res)=>{
    const path=req.url
    const method=req.method
    console.log(path,method);

    if (path.includes("/abc")&&method=="GET") {
        res.write("home page")
        res.end()
        
    }
    else{
        res.write("con")
        res.end()
    }
}).listen(9000)

