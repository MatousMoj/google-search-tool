# Google Search Tool

Simple web application that retrieves Google search results from the first page using SerpAPI.

## Features

- Search Google results
- Display organic search results
- Export results to JSON
- Unit tests with Jest
- Docker Compose support
- Frontend + Backend deployment

## Technologies

- Node.js
- Express
- HTML/CSS/JavaScript
- Jest
- Docker Compose

## Local development

### Standard run

Backend:

```bash
cd backend
npm install
node server.js
```

Frontend:

Open `frontend/index.html`

## Docker Compose

Run the whole project:

```bash
docker compose up --build
```

## Online deployment

Frontend:
https://google-search-tool-matous.netlify.app

Backend:
https://google-search-tool.onrender.com/search?q=tesla