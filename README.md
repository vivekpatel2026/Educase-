# 📘 School Management API  

A **Node.js + Express API** for managing school data.  
This system enables users to:  
- **Add new schools**  
- **Retrieve a list of schools sorted by proximity**  

The API uses **MySQL** as the database and includes **input validation** for data integrity.  

---

## 🚀 Tech Stack  

- **Backend:** Node.js, Express  
- **Database:** MySQL  
- **Dependencies:**  
  - `express`  
  - `mysql2`  
  - `dotenv`  
  - `body-parser`  

---

## 📑 Table of Contents  

- [Features](#features)  
- [Prerequisites](#prerequisites)  
- [Setup and Installation](#setup-and-installation)  
- [Project Structure](#project-structure)  
- [Environment Variables](#environment-variables)  
- [API Endpoints](#api-endpoints)  
- [Running the Project](#running-the-project)  
- [Dependencies](#dependencies)  
- [License](#license)  
- [Complete Code](#complete-code)  

---

## ✨ Features  

- ➕ Add new schools to the database  
- 📍 List schools sorted by **distance** from a given user location  
- ✅ Input validation for reliable data  
- ⚡ Lightweight, scalable, and easy to extend  

---

## 📌 Prerequisites  

- [Node.js](https://nodejs.org/) (v14 or later)  
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)  

---

## ⚙️ Setup and Installation  

### 1️⃣ Clone the Repository  

git clone <your-repository-url>
cd school-management-api
### 2️⃣ Install Dependencies

npm install
### 3️⃣ Set Up the MySQL Database

CREATE DATABASE school_db;

USE school_db;

CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL
);
### 4️⃣ Create a .env File

Database Configuration
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=school_db

Server Configuration
PORT=3000
### 5️⃣ Start the Server

node index.js

# 🌐 API Endpoints  

1. ➕ Add School

Endpoint: /addSchool
Method: POST
Content-Type: application/json

Request Body

{
"name": "Bhopal Public School",
"address": "123 Main St, Bhopal",
"latitude": 23.259933,
"longitude": 77.412613
}

Success Response (201)

{
"message": "School added successfully!",
"schoolId": 1
}
<img width="1385" height="976" alt="Screenshot 2025-08-21 125108" src="https://github.com/user-attachments/assets/b6eef2dd-4ce7-4b32-b416-818c309ecca1" />

2. 📍 List Schools by Proximity

Endpoint: /listSchools
Method: GET

Query Parameters

lat (required) → User’s latitude

lon (required) → User’s longitude

Example Request

/listSchools?lat=23.2599&lon=77.4126

Success Response (200)

[

{
"id": 1,
"name": "Bhopal Public School",
"address": "123 Main St, Bhopal",
"latitude": 23.2599,
"longitude": 77.4126,
"distance": 0.2890530752765345
}

]

<img width="1397" height="763" alt="Screenshot 2025-08-21 125126" src="https://github.com/user-attachments/assets/91ad946d-5a0c-42be-b3c6-1dc826d4a4c0" />

