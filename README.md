# Storefront Backend Project

This is a Node.js + Express + PostgreSQL API for an online storefront.  
It provides endpoints for managing users, products, and orders.

## Getting Started

To install all dependencies, run:
npm install

## Setup Environment Variables

Create a .env file in the project root and add the following:
POSTGRES_HOST=localhost
POSTGRES_DB=store_db
POSTGRES_TEST_DB=store_test_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres_password
PORT=3000
TOKEN_SECRET=secret123

## dependencies

"dependencies": {
"bcrypt": "^6.0.0",
"body-parser": "^1.19.0",
"db-migrate": "^0.11.14",
"db-migrate-pg": "^1.5.2",
"dotenv": "^17.2.3",
"express": "^4.17.1",
"jsonwebtoken": "^9.0.2",
"pg": "^8.5.1",
"typescript": "^4.1.3"
},

## "devDependencies": {

    "@types/bcrypt": "^6.0.0",
    "@types/express": "^4.17.9",
    "@types/jasmine": "^3.10.18",
    "@types/jsonwebtoken": "^9.0.10",
    "@types/node": "^18.19.130",
    "@types/pg": "^7.14.7",
    "@types/supertest": "^6.0.3",
    "jasmine": "^3.99.0",
    "jasmine-spec-reporter": "^6.0.0",
    "jasmine-ts": "^0.3.0",
    "supertest": "^7.1.4",
    "ts-node": "^9.1.1",
    "tsc-watch": "^4.2.9"

}

### Database Setup

I used Docker :
Install Docker
Create and run a new PostgreSQL container with:docker run --name store-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres_password -e POSTGRES_DB=store_db -p 5432:5432 -d postgres
Checked if the container is running:docker ps
Connect to the database:docker exec -it store-db psql -U postgres -d store_db

#### Run database migrations

Run database migrations:db-migrate up

##### Running the Project

npm run watch
docker-compose up

###### Ports

Backend : 3000
Postgress : 5432

###### Testing

$env:NODE_ENV="test"
npx db-migrate up
npm run test
