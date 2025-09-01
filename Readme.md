
# **Exchange Trading System**

This is a stock buy sell fun game app. I have tried my node.js skills here. I created OOP repositories and services. Created controllers and api's with swagger. I have toekn based authentication. I used TypeScript it makes easier to control types. There is Sequelize ORM for crud process, pg for postgresql. I configurated docker for postgresql.


## **Libraries**

### Security & Authentication
- bcrypt: Password hashing library (encrypts passwords)
- jsonwebtoken: JWT tokens for user authentication

### Web Framework & Middleware
- express: Main web framework for Node.js (handles HTTP requests)
- cors: Allows frontend to make requests to this API
- helmet: Adds security headers to prevent attacks
- compression: Compresses responses to save bandwidth
- express-rate-limit: Limits how many requests a user can make
- morgan: Logs HTTP requests (for debugging)

### Configuration & Environment
- dotenv: Loads environment variables from .env file

### Database
- pg: PostgreSQL database driver
- pg-hstore: Handles PostgreSQL JSON data

### Data Validation
- joi: Validates incoming data (email format, required fields, etc.)

### Dependency Injection
- inversify: Manages dependencies between different parts of the app
- reflect-metadata: Required for TypeScript decorators used by Inversify

### TypeScript & Development Tools
- typescript: Adds type checking to JavaScript
- tsx: Runs TypeScript files directly without compiling
- ts-node: Alternative TypeScript runner
- nodemon: Automatically restarts server when files change

### Database ORM (Object-Relational Mapping)
- sequelize: Maps JavaScript objects to database tables
- sequelize-cli: Command line tools for Sequelize


## **Installation**

### Prerequisites
- Node.js (v20.x or above)
- PostgreSQL
- Git

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment Variables

Create your `.env` file. You can copy from env.example then update the `.env` file with your settings

### Step 3: Run Database Migrations and Seed

To create the database tables and seed initial data, run the following commands:

```bash
docker compose up
npm run migrate
npm run seed:all
```

### Step 4: Start the Application

To start the project in development mode:

```bash
npm run dev
```

To start the project in debug mode:

```bash
npm run debug
```

## **API Documentation**

You can test the API endpoints using the `Exchange.postman_collection.json` file located in the root directory of the project. This file contains all the API endpoints of the application.

## **Database Structure**

The project uses the following database structure:

1. **Users**: Stores user information.
2. **Shares**: Stores registered stocks.
3. **Portfolios**: Stores user portfolios.
4. **Trades**: Logs buy/sell operations.(Market Operation)
5. **Transactions**: Logs deposit and withdrawal transactions.
6. **SharePrices**: Records stock prices.
7. **PortfolioHoldings**: Stores the amount of shares users hold.
8. **Orders**: Stores buy/sell orders. (Limit Operation)



