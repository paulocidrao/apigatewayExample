import express from "express";

const app = express();

app.get("/api/1", (request, response) => {
  console.log("ROTA DO PRIMEIRO APP CHAMADO");
  response.json({ message: "hello world from app 1" });
});

app.listen(3000);
