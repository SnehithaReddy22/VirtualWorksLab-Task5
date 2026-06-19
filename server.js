
const express=require('express');
const cors=require('cors');

const app=express();
app.use(cors());

let users=[
{id:1,name:'Alex Rivers',role:'Senior Developer',available:true},
{id:2,name:'Samantha Chen',role:'UX Designer',available:false},
{id:3,name:'Jordan Taylor',role:'Project Manager',available:true},
{id:4,name:'Maria Garcia',role:'Marketing Lead',available:false}
];

app.get('/users',(req,res)=>res.json(users));

app.put('/users/:id',(req,res)=>{
 const u=users.find(x=>x.id==req.params.id);
 u.available=!u.available;
 res.json(u);
});

app.listen(5000,()=>console.log('Server running on port 5000'));
