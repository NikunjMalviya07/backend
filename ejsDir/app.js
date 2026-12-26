import express from "express";
import path from "path";

const app = express();


const PORT = 2862;

app.listen(PORT , () => {
    console.log(`Listening on port ${PORT}`);
})

app.set("view engine" , "ejs");
app.set("views" , path.join(import.meta.dirname,"/views"));

app.get("/" , (req, res) => {
    res.render("home");
})