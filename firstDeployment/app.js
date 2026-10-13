require('dotenv').config();
const express = require("express");
const app = express();

const port = 2862

app.listen(process.env.PORT , () => {
    console.log(`Listning on port ${port}`);
})

app.get("/" , (req ,res) => {
    res.send('App is stated');
})

