# Inventory API

A stateless Express API on port 3000. Each request supplies its own inventory counts.

## Run locally with Node.js 24

```powershell
npm ci
npm test
npm start
```

## Run with Docker

Stop the local Node process first if it is using port 3000.

```powershell
docker build -t inventory-api .
docker run -d --name inventory-api -p 127.0.0.1:3000:3000 inventory-api
```

## Check the API in PowerShell

```powershell
curl.exe -i http://localhost:3000/health
'{"quantity":10,"sold":3}' | curl.exe -i -H "Content-Type: application/json" --data-binary '@-' http://localhost:3000/stock
'{"quantity":3,"sold":4}' | curl.exe -i -H "Content-Type: application/json" --data-binary '@-' http://localhost:3000/stock
```

The health check returns HTTP 200 with `{"status":"running"}`. The first sale returns HTTP 200 with `{"remaining":7}`. The second returns HTTP 400 because sales exceed stock.

Both fields must be non-negative safe integers. Missing fields, strings, fractions and negative numbers return HTTP 400.

Stop and remove the container with `docker rm -f inventory-api`.
