//Application Programming Interface
//REST - Representational State Transfre

//GET
//POST
//PUT / PATCH
//DELETE

//JSON - JavaScript Object Notation

import express from "express";

const app = express();
const PORT = 3000;
const arrResponse = [
    {name: "Gabriel", company: "Hashtag Progamação"},
    {name: "Grazi", company: "HashtagTreinamentos"}
];

app.get("/", (request, response) => {
    response.json(arrResponse);
});

app.listen(PORT, () => console.log(`O servidor está rodando na porta: ${PORT}`))


