const express = require('express')
const app = express()
const cors = require('cors');
const port = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send('users server is ruuning')
})


const users =[
    {id:1, name:'sabana',email:'sabana@gmail.com'},
    {id:2, name:'sabnoor',email:'sabnoor@gmail.com'},
    {id:3, name:'siam',email:'siam@gmail.com'}
]

app.get('/users',(req,res)=>{
    res.send(users);
})


app.post('/users',(req,res)=>{
    console.log('users post method');
    console.log(req.body)

    const newUser = req.body;
    newUser.id = users.length + 1;
    res.send(newUser);
})

app.listen(port,()=>{
    console.log(`Users server running on port ${port}`);
})