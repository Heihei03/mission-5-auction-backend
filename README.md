# Auction API

A REST API built with **Node.js**, **Express**, **MongoDB**, and **Mongoose** for searching auction items stored in a MongoDB database.

## Features

- Search auction items by keyword.
- Case-insensitive matching against item titles and descriptions.
- Returns matching items as JSON.
- Basic request validation and error handling.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## Getting Started

### Prerequisites

- Node.js
- MongoDB instance

### Installation

Clone the repository:

```bash
git clone https://github.com/Heihei03/mission-5-auction-backend
cd <repository-folder>
```

Install dependencies:

```bash
npm install
```

### Configuration

Create a `.env` file in the project root and configure your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

Make sure your application is configured to load the environment variables.

### Running the API

Start the server using your configured start script:

```bash
npm start
```

## API Endpoints

### Search Auction Items

`GET /search?q=<keyword>`

Searches auction items by matching the keyword against their title and description.

**Example request:**

```http
GET /search?q=keyboard
```

**Response:**

Returns an array of matching auction items in JSON format.

If the search query is missing or invalid, the API returns a `400` status code. Server errors return a `500` status code.
