# MERN Stack Backend Integration – Employee Management API

## Project Overview
This project is a RESTful Employee Management API built using Node.js, Express.js, and MongoDB. It provides CRUD operations and advanced features such as searching, filtering, sorting, and pagination.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS
- Morgan
- express-validator
- Nodemon

## Project Structure

Day-15-MERN-Backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── employeeController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── errorHandler.js
│   └── logger.js
│
├── models/
│   └── Employee.js
│
├── routes/
│   └── employeeRoutes.js
│
├── screenshots/
│   
│
├── utils/
│   └── apiFeatures.js
│
├── app.js
├── server.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yashrajgosavi13-spec/Day-15-MERN-Backend.git
```

2. Open the project folder:
```bash
cd Day-15-MERN-Backend
```

3. Install dependencies:
```bash
npm install
```

4. Create a `.env` file in the root directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the development server:
```bash
npm run dev
```

Server runs at:
`http://localhost:5000`

## Employee API Endpoints

Base URL: `http://localhost:5000/api/employees`

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/employees | Get all employees |
| GET | /api/employees/:id | Get employee by ID |
| POST | /api/employees | Add a new employee |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee |

## Advanced API Features

- Search employees by name.
- Filter employees by department.
- Sort employees by salary or joining date.
- Pagination using page and limit query parameters.
- Request logging using Morgan.
- Global error handling.
- Employee data validation using the Employee model.

### Example Queries

Search:
`GET /api/employees?search=Amit`

Department filter:
`GET /api/employees?department=IT`

Sort by salary:
`GET /api/employees?sort=salary`

Sort by joining date:
`GET /api/employees?sort=-joiningDate`

Pagination:
`GET /api/employees?page=1&limit=2`

## Employee Data Fields

- employeeId
- fullName
- email
- phone
- department
- designation
- salary
- joiningDate
- status
- createdAt

## API Testing

All API endpoints were tested using Thunder Client in Visual Studio Code.

## Screenshots

Screenshots of database connection, API operations, and testing are available in the `screenshots` folder.

## Environment Variables

Sensitive configuration values are stored in the `.env` file. The `.env` file is excluded from Git using `.gitignore`.


## Screenshots

### 1. Database Connection
![Database Connection](screenshots/database-connection.png)

### 2. Get All Employees
![Get All Employees](screenshots/get-all-employees.png)

### 3. Add Employee (POST)
![Add Employee](screenshots/post-employee.png)

### 4. Get Employee By ID
![Get Employee By ID](screenshots/get-employee-by-id.png)

### 5. Update Employee (PUT)
![Update Employee](screenshots/update-employee.png)

### 6. Delete Employee
![Delete Employee](screenshots/delete-employee.png)

### 7. Validation Error
![Validation Error](screenshots/validation-error.png)

### 8. Search Employee
![Search Employee](screenshots/search-employee.png)

### 9. Department Filter
![Department Filter](screenshots/department-filter.png)

### 10. Sort By Salary
![Sort By Salary](screenshots/sort-by-salary.png)

### 11. Sort By Joining Date
![Sort By Joining Date](screenshots/sort-by-joining-date.png)

### 12. Pagination
![Pagination](screenshots/pagination.png)

## Author
**Yashraj Vinayak Gosavi**

ApexLark Full Stack Development Internship Program

Intern ID: APL-2026-09
