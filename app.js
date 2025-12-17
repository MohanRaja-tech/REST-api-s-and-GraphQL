import express from 'express';
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
let users = ["MohanRaja","Iyyapan","Jegan"];
const userdata = [
    {
        id : 1,
        name : "MohanRaja",
        email : "mohan@gmail.com",
        age : 20,
        Role : "Full Stack Developer"
    }
    ,{
        id : 2,
        name : "Iyyapan",
        email : "iyyapan@gmail.com",
        age : 20,
        Role : "Cloud Engineer"
    }
]
app.listen(3000,() => {
    console.log("Server running on the Port 3000");
})

app.get('/',(req,res) => {
    console.log(req.method);
    res.status(200).send(userdata);
})

app.post('/register',(req,res) => { 
   const{body} = req;
   const userexist = userdata.find((user) => user.email == body.email);
   if(userexist) {
        return res.status(409).send("User Already Exists");
   }
   userdata.push(body);
   res.status(201).send(
    {
        success:"true",
        message:"user updated",
        User:body
    }
   )
    
})

app.put('/api/users/:id',(req,res) => {
    const id = parseInt(req.params.id)-1;
    console.log(id);
    if(isNaN(id)) res.status(400).send("Bad Request 404 Not Found");
    const userindex = userdata.findIndex((user) => user.id === id);
    if(userindex == -1) res.status(400).send("Invalid user id");
    const{body}=  req;
    userdata[userindex] = {id : id,...body};
    res.status(200).send({success : "true",message : "User Updated"});
    console.log(userdata[id-1]);

})
app.delete('/api/users/:id',(req,res) => {
    let id = parseInt(req.params.id);
    if(isNaN(id)) res.status(400).send("Bad Request 404 Not Found");
    const userindex = userdata.findIndex((user) => user.id === id);
    if(userindex == -1) res.status(400).send("Invalid user id");
    userdata.splice(userindex,1);
    res.status(200).send({success : "true",message:"User Deleted"});
    console.log(userdata);
})

app.get('/api',(req,res) => {
    let {id,name} = req.query;
    console.log(id,name);
    id = parseInt(id);
    if(isNaN(id)) res.status(400).send("Bad Request 404");
    const index = userdata.findIndex((user) => user.id === id);
    if(index == -1) console.log("Invalid Id");
    if(!userdata[index].name === name) res.status(400).send("User Not Found");
    else res.status(200).send({sucess : "true" , user : userdata[index]}); 

})
