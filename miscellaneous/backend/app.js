import express from "express";
const app = express();

const port = 2862;

app.use(express.urlencoded({extended : true}));
app.use(express.json());

app.get("/register" , (req , res)=>{
    res.send("Get Response");
})

app.post("/register" , (req , res)=>{
    const { user , password} = req.body;
    res.send(`Post Response...Welcome ${user}`);
})

app.get("/", (req , res)=>{
    res.send("Backend is running");
})

app.listen(port ,  ()=>{
    console.log(`Listening on port ${port}`);
})