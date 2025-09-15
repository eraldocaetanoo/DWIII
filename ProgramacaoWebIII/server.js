const express = require('express');
const app = express();
const port = process.env.port || 3000;

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get('/', (req,res)=>{
    res.send("Ola mundo")
});

app.post('/salvar', (req,res)=>{
    const {nome, idade} = req.body  
    res.send("Ola mundo" + nome)
});

app.post('/soma', (req,res)=>{
    const {n1, n2} = req.body
    let soma = parseFloat(n1) + parseFloat(n2)
    res.send("Ola mundo" + soma)
});

app.listen(port, ()=>{
    console.log("express rodando")
})