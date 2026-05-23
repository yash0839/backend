const express = require("express")

const app = express() // server instance create krna 

app.get('/', (req, res)=> {
    res.send("hello word")
})

app.get('/about',function(req, res){
    res.send("this is about page")
})


app.listen(3000)// server start krna

//npx nodemon server.js  // server ko auto restart krne ke liye jab bhi code me changes ho      