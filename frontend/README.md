# Internship_work_day_7
Project Name:- CLIENT-PORTAL

# About Project
In this project we create a new project for the project table for the given database. In this process we create dabase to store data, FastAPI to perform crud operations, React frontend to show the data in project table which is enter in the project form.

# Tech Stack 
Frontend:
React js
CSS
axios

Backend:
FastAPI
python

Database:
MySQL

# Installation & Setup
Frontend:
npx create-react-app frontend
cd frontend
npm install 
npm start

Runs on:
http://localhost:3000 

Backend:
cd backend
uvicorn app.main:app --reload

Runs on:
http://127.0.0.1:8000

Database(MySQL):
Create Database client_portal;


# How it works:
1. When user fill the Project form and click the Add Project button the request send to the server
2. Then the FastAPI accept the request and store that data in 
MySQL database
3. The saved data display on the frontend in the Project Table.
4. All stored data in MySQL is display on the frontend.

# Author
Vikas Sutar
