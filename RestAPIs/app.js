import express, { urlencoded } from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 2862;

app.use(express.urlencoded({extended : true}));
app.use(express.json());

const __filename  = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let posts = [
    {
        id: 1,
        username: "nikunj_malviya",
        content: "This is my first post"
    },
    {
        id: 2,
        username: "nikunj_malviya",
        content: "This is my second post"
    },
    {
        id: 3,
        username: "nikhil_kumar",
        content: "This is my third post"
    }
];

app.get("/posts" , (req, res) => {
    res.json(posts);
})

app.get("/posts/new" , (req , res) => {
    res.sendFile(__dirname + "/public/new.html");
})


app.get("/posts/:id" , (req,res) => {
    let id = Number(req.params.id);
    let postFound = posts.find((p)=> p.id === id);

    if(!postFound) {
        return res.status(404).json({
            message : "Post Not Found"
        });
    }

    res.json(postFound);
})

app.post("/posts" , (req,res) => {
    let {username , content} = req.body;
    let newPost = {
        id:Date.now(),
        username : username,
        content : content
    }

    posts.push(newPost);

    res.status(201).json({
        message: "Post created successfully",
        post: newPost
    });

})

app.listen(port , ()=>{
    console.log(`Listening on port ${port}`)
})