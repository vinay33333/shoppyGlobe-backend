ShoppyGlobe Backend API

ShoppyGlobe Backend API is a RESTful service developed for an e-commerce application. It manages user authentication, product catalog operations, and a secure shopping cart system. The application is implemented using the Model–View–Controller (MVC) architecture to ensure clean separation of concerns, scalability, and maintainability.

Features Implemented:

User Authentication:
Secure user registration and login functionality is implemented. Passwords are securely hashed using bcrypt, and JWT-based authentication is used to protect sensitive routes.

Product Management:
The application supports fetching all available products and fetching individual product details using product ID. All product data is stored and managed using MongoDB.

Shopping Cart (Protected APIs):
Authenticated users can add products to their cart, update product quantities, and remove products from the cart. Each cart is linked to the authenticated user.

Validation and Error Handling:
Input validation is implemented for user credentials. Centralized error handling middleware is used to manage server errors gracefully.

Technology Stack:

Runtime: Node.js  
Framework: Express.js  
Database: MongoDB  
ODM: Mongoose  
Authentication: JSON Web Tokens (JWT)  
Security: bcrypt, dotenv  
Testing Tool: Thunder Client  
Version Control: Git and GitHub  

Setup Instructions:

Step 1: Clone the Repository  
git clone https://github.com/vinay33333/shoppyGlobe-backend.git
cd shoppyglobe-backend  

Step 2: Install Dependencies  
npm install  

Step 3: Environment Configuration  
Create a .env file in the project root directory and add the following values:  
PORT=3000  
MONGO_URI=mongodb://localhost:27017/shoppyglobe  
JWT_SECRET=vinay_secure_secret_key  

Step 4: Seed the Database (Optional)  
node seeder.js  

Step 5: Run the Server  
node server.js  

The server will start at:  
http://localhost:3000  

API Endpoints:

Authentication APIs:
POST /api/register – Register a new user  
POST /api/login – Login and receive JWT token  

Product APIs: 
GET /products – Fetch all products  
GET /products/:id – Fetch product by ID  

Cart APIs (JWT Protected):
POST /cart – Add product to cart  
PUT /cart/:productId – Update product quantity  
DELETE /cart/:productId – Remove product from cart  

Project Structure:

shoppyglobe-backend  
config/db.js – Database connection  
controllers – Business logic for authentication, products, and cart  
middleware – JWT authentication and error handling  
models – Mongoose schemas for users, products, and carts  
routes – API route definitions  
screenshots – API testing and MongoDB verification screenshots  
seeder.js – Database seeding script  
server.js – Application entry point  
README.md – Project documentation  

Screenshots and Documentation:

The screenshots folder contains proof of execution for the following APIs and database operations:  
User Registration API  
User Login API  
Get All Products  
Get Product by ID  
Add to Cart  
Update Cart  
Delete Cart  
MongoDB Users Collection  
MongoDB Products Collection  
MongoDB Carts1 Collection
MongoDB Carts2 Collection  
Server Running Output  

A Word document is also included with all screenshots arranged sequentially for submission.

Architecture Explanation:

This project follows the MVC (Model–View–Controller) pattern. Models define MongoDB schemas, Controllers handle business logic, Routes define API endpoints, and Middleware manages authentication and error handling. This architecture improves readability, scalability, and long-term maintainability.

Testing Strategy:

All APIs were tested using Thunder Client. Protected routes were verified using JWT tokens. MongoDB collections were validated using MongoDB Compass. Screenshots were captured as proof of successful execution.

Author:
Sampath Vinay Ram Vuppala  
Backend Developer – Node.js and MongoDB  

GitHub Repository:

Repository Link:  
https://github.com/vinay33333/shoppyGlobe-backend.git
