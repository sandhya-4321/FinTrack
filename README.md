
# FinTrack – Personal Finance Management Application

## 1. Project Overview

FinTrack is a full-stack personal finance management application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application helps users manage their personal finances by tracking income and expenses, creating monthly budgets, monitoring spending, and viewing financial reports.

The main objective of this project is to provide a simple and user-friendly platform for managing financial activities in one place.

## 2. Features

### Authentication and User Management
- User registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Forgot password functionality.
- Reset password through email verification.
- Update user profile information.

### Dashboard
- Display total income.
- Display total expenses.
- Calculate available balance.
- Show recent transactions.
- Visualize financial activities using charts.

### Transaction Management
- Add income and expense transactions.
- View transaction history.
- Search transactions.
- Filter transactions by income and expense.
- Delete transactions.

### Budget Management
- Create monthly budgets by category.
- Track category-wise expenses.
- Calculate remaining budget.
- Display budget usage percentages.
- Delete budgets.

### Financial Reports
- Monthly income and expense comparison.
- Expense category analysis.
- Interactive financial charts.
- Recent transaction summaries.

### Responsive Design
- Blue-and-white user interface.
- Responsive layouts for desktop, tablet, and mobile screens.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Routing | React Router |
| API Communication | Axios |
| Charts | Recharts |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Email Service | Nodemailer |
| Development Tools | VS Code, Git, GitHub, Code0 |

## 4. Application Architecture

FinTrack follows a client-server architecture.

### Frontend Layer
- Built using React.js.
- Provides the user interface.
- Uses React Router for navigation.
- Uses Axios to communicate with backend APIs.

### Backend Layer
- Built using Node.js and Express.js.
- Handles authentication and application logic.
- Provides REST API endpoints.
- Uses middleware to protect private routes.

### Database Layer
- MongoDB stores application data.
- Mongoose manages database models and operations.
- User, transaction, and budget information are stored separately.

### Authentication Flow
1. User registers with personal details.
2. Password is hashed before saving.
3. User logs in using email and password.
4. Backend generates a JWT token.
5. Protected APIs validate the token before processing requests.

## 5. Project Folder Structure

```text
FinTrack/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── screenshots/
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   ├── transactions.png
│   ├── budgets.png
│   ├── reports.png
│   └── profile.png
│
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js
- npm
- MongoDB database
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/sandhya-4321/FinTrack.git
cd FinTrack
```

### Step 2: Backend Installation

Navigate to the server folder:

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following configuration with your own values:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password
CLIENT_URL=http://localhost:5173
```

**Important:** Never upload your actual `.env` file or credentials to GitHub.

### Step 4: Start Backend Server

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### Step 5: Frontend Installation

Open another terminal and navigate to the client folder:

```bash
cd client
npm install
```

### Step 6: Start Frontend Application

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## 7. API Endpoints

### Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password/:token` | Reset password |
| PUT | `/api/auth/profile` | Update profile |

### Transaction APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/transactions` | Add transaction |
| GET | `/api/transactions` | Get transactions |
| GET | `/api/transactions/summary` | Get financial summary |
| DELETE | `/api/transactions/:id` | Delete transactions |

### Budget APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/budgets` | Create budget |
| GET | `/api/budgets` | Get budgets |
| DELETE | `/api/budgets/:id` | Delete budgets |

## 8. Testing and Validation

The following development checks and manual tests were performed:

- Frontend ESLint validation completed successfully.
- Backend JavaScript syntax validation completed successfully.
- Frontend dependencies verified.
- Backend dependencies verified.
- MongoDB connection tested successfully.
- Authentication APIs tested.
- Transaction creation and retrieval tested.
- Budget creation and expense calculations tested.
- Main application pages tested in the browser.

## 9. Code0 – AI Development Tool Usage

Code0 VS Code Extension was used during development to assist with code understanding, project analysis, debugging, and code quality improvements.

### Development Activity 1: Project Architecture Review

**How Code0 helped:**
- Reviewed the frontend and backend folder organization.
- Identified the responsibilities of routes, controllers, models, and middleware.
- Provided recommendations for improving project structure.

**Independent verification:**
Reviewed the project folders and checked the API routes and controller files.

**Outcome:**
Improved understanding of the application architecture.

### Development Activity 2: Frontend Code Quality Review

**How Code0 helped:**
- Identified ESLint errors and React Hook dependency warnings.
- Suggested improvements for data-fetching functions.

**Independent verification:**
Updated the relevant React components and executed `npm run lint`.

**Outcome:**
Frontend lint validation completed successfully.

### Development Activity 3: UI Styling Review

**How Code0 helped:**
- Identified inconsistencies in the Reports and Profile page styling.
- Highlighted mismatches between CSS class names and imported stylesheets.

**Independent verification:**
Updated the CSS imports and checked both pages in the browser.

**Outcome:**
Reports and Profile pages displayed correctly.

### Development Activity 4: Backend and Dependency Review

**How Code0 helped:**
- Reviewed backend JavaScript files and dependency configuration.
- Highlighted areas requiring additional validation and security improvements.

**Independent verification:**
Ran Node.js syntax checks and `npm ls --depth=0` for backend dependencies.

**Outcome:**
Backend syntax and installed dependencies were verified.

### Development Activity 5: Security and Improvement Review

**How Code0 helped:**
- Identified potential security and validation improvements.
- Highlighted areas such as API rate limiting, input validation, and error handling.

**Independent verification:**
Reviewed the recommendations and verified that the root `.gitignore` excludes the backend environment file.

**Outcome:**
Identified future improvements and protected the local environment configuration from accidental Git tracking.

## 10. Screenshots

### Login Page

![FinTrack Login Page](screenshots/login.png)

### Register Page

![FinTrack Register Page](screenshots/register.png)

### Dashboard

![FinTrack Dashboard](screenshots/dashboard.png)

### Transactions

![FinTrack Transactions](screenshots/transactions.png)

### Budgets

![FinTrack Budgets](screenshots/budgets.png)

### Reports

![FinTrack Reports](screenshots/reports.png)

### Profile

![FinTrack Profile](screenshots/profile.png)

## 11. Known Limitations and Future Improvements

The following improvements can be considered in future versions:

- Add transaction editing functionality.
- Add budget editing functionality.
- Implement pagination for transaction history.
- Add automated unit and integration tests.
- Implement API rate limiting and additional security protections.
- Improve server-side input validation.
- Deploy the application to a cloud platform.

---

**Project Name:** FinTrack

**Technology:** MERN Stack

**Project Type:** Full Stack Web Application

**Purpose:** Personal Finance Management

**GitHub Repository:** https://github.com/sandhya-4321/FinTrack
