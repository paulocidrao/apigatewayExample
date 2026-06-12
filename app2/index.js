import express from "express";

const app = express();

app.get("/api/2", (request, response) => {
  console.log("ROTA DO SEGUNDO APP CHAMADO");
  response.json({ message: "hello world from app 2" });
});

app.listen(3002);
