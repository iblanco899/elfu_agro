const express = require('express');
const bodyParser= require('body-parser');

require('dotevn').config();
const app=express();

app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());

app.use('/',(req,res)=>{
    return res.join({'msg':"this is some home page"});
});

app.listen(process.env.Port,async()=>{
    console.log(`Serer Started at port ${process.env.Port}`);
})