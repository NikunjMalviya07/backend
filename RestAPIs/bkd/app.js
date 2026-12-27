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

// get all posts
app.get("/posts" , (req, res) => {
    res.json(posts);
})

// create new post
// send a html page in response

app.get("/posts/new" , (req , res) => {
    res.sendFile(__dirname + "/public/new.html");
})

// send the data to the backend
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

// get post by id

app.get("/posts/:id" , (req,res) => {
    let id = Number(req.params.id);

    if(Number.isNaN(id)) {
        return res.status(400).json({
            message : "Id is not valid"
        });
    }

    let postFound = posts.find((p)=> p.id === id);

    if(!postFound) {
        return res.status(404).json({
            message : "Post Not Found"
        });
    }

    res.json(postFound);
})

// Update Route
app.patch("/posts/:id" , (req , res) => {
    const {id} = req.params;
    const { content } = req.body;
    let postFound = posts.find((p) => p.id === Number(id));

    if(!postFound) {
        res.status(404).json({
            message : "post not found"
        });
    }

    postFound.content = content;

    res.json({
        message : "Content Updated successfully",
        post : postFound
    });
})

// Delete 
app.delete("/posts/:id" , (req , res) => {
    const { id } = req.params;
    
    let postIdIdx = posts.findIndex(
        (p) => p.id === Number(id)
    );

    if(postIdIdx === -1) {
        res.status(404).json({
            message : "Post Not Found"
        })
    }

    let deletePost = posts.splice(postIdIdx , 1);

    res.json({
        message : "Post Deletd Successfully",
        post : deletePost[0]
    });
});

app.listen(port , ()=>{
    console.log(`Listening on port ${port}`)
})