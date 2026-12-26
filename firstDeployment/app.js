require('dotenv').config();
const express = require("express");
const app = express();

const port = process.env.PORT || 2862

app.listen(process.env.PORT , () => {
    console.log(`Listning on port ${port}`);
});


app.get("/", (req , res) => {
    res.send("You response send on the root path");
})

app.get("/search", (req , res) => {
    const {q1 }= req.query;
    const {q2} = req.query;
    res.send(`You response send on the search path ${q1} & ${q2}`);
})

app.get("/browser", (req , res) => {
    res.send("You response send on the browser path");
})

app.get("/:username/:id" , (req , res ) => {
    console.log(req.params);
    const {username} = req.params;
    const {id}  = req.params;
    res.type("text/plain").send( `Here is your response for username ${username} & id ${id}`);
}) 


app.use((req , res) => {
    console.log("Request received");
    let code = "<h1>Nikunj</h1> <ul><li>Hi</li> <li>Nikunj Malviya</li></ul>"
    res.send(code);
    console.log("Response Send");
});


app.get("/*i" , (req , res) => {
    res.send("This page does not exist");
})
