# API Gateway

Projeto com dois microservicos Node.js/Express e um gateway KrakenD na frente deles.
O intuito é ser um projeto extremamente simples, para compreender como funciona a comunicação entre um gateway e microservicos.

## Estrutura

- `app1/`: servico 1, responde em `/api/1`
- `app2/`: servico 2, responde em `/api/2`
- `krakend/`: configuracao do API Gateway
- `docker-compose.yml`: sobe todo o ambiente

## Requisitos

- Docker
- Docker Compose

## Como executar

A partir da raiz do projeto, execute:

```bash
docker compose up --build
```

Se preferir rodar em segundo plano:

```bash
docker compose up --build -d
```

## Servicos e portas

- KrakenD: `http://localhost:8080`
- App 1: `http://localhost:3000`
- App 2: `http://localhost:3002`

## Rotas disponiveis

Acesse as rotas pelo gateway:

- `GET /api/1`
- `GET /api/2`

Exemplo:

```bash
curl http://localhost:8080/api/1
curl http://localhost:8080/api/2
```

## Observacao

O projeto atualmente nao tem scripts de `start` nos `package.json`. Por isso, a forma mais simples de subir tudo e via `docker compose up --build`.
