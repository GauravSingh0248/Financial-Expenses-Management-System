# 💰 Finance Management System

A complete full-stack finance management application built with React, Node.js, Express, and MongoDB.

## 🧱 Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB (Mongoose)
- **Database**: MongoDB Atlas
- **Authentication**: JWT (JSON Web Token) + bcrypt
- **Styling**: Tailwind CSS

## 📁 Project Structure

```
DBMS/
├── client/          # Frontend React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   └── App.jsx
│   └── package.json
├── server/          # Backend Express application
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── index.js
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB instance)

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string_here
   JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
   ```

   **Important**: 
   - Replace `your_mongodb_atlas_connection_string_here` with your MongoDB Atlas connection string
   - Replace `your_super_secret_jwt_key_here_change_this_in_production` with a strong, random secret key

4. Start the server:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create a `.env` file in the `client` directory if you need to change the API URL:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The client will run on `http://localhost:3000`

## 📊 Database Schema

### Users Collection
- `name` (String) - User's full name
- `email` (String, unique) - User's email address
- `passwordHash` (String) - Hashed password
- `accountType` (String, default: "standard")
- `createdAt` (Date) - Account creation date

### Accounts Collection
- `userId` (ObjectId, ref: users) - Reference to user
- `name` (String) - Account name
- `balance` (Number, default: 0) - Current balance
- `type` (String) - Account type (e.g., "Savings", "Wallet", "Credit")

### Transactions Collection
- `userId` (ObjectId, ref: users) - Reference to user
- `accountId` (ObjectId, ref: accounts) - Reference to account
- `type` (String) - "income" or "expense"
- `amount` (Number) - Transaction amount
- `category` (String) - Transaction category
- `note` (String) - Optional note
- `date` (Date) - Transaction date

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Authenticate user

### Accounts (Protected)
- `GET /api/accounts` - Get all user accounts
- `POST /api/accounts` - Create a new account
- `DELETE /api/accounts/:id` - Delete an account

### Transactions (Protected)
- `GET /api/transactions` - Get all user transactions
- `GET /api/transactions/summary` - Get financial summary (income, expenses, balance)
- `POST /api/transactions` - Create a new transaction
- `DELETE /api/transactions/:id` - Delete a transaction

## 🎨 Features

- ✅ User authentication (Signup/Login)
- ✅ JWT-based session management
- ✅ Multiple account management
- ✅ Income and expense tracking
- ✅ Transaction categorization
- ✅ Financial dashboard with summaries
- ✅ Responsive design with Tailwind CSS
- ✅ Protected routes and user-specific data

## 📝 Usage

1. **Sign Up**: Create a new account with your name, email, and password
2. **Sign In**: Login with your credentials
3. **Create Accounts**: Add financial accounts (Savings, Wallet, Credit, etc.)
4. **Add Transactions**: Record income and expenses linked to accounts
5. **View Dashboard**: See your total income, expenses, and net balance
6. **Manage Transactions**: View, filter, and delete transactions

## 🔒 Security Features

- Passwords are hashed using bcrypt
- JWT tokens for secure authentication
- Protected API routes with middleware
- User-specific data isolation
- Token expiration (7 days)

## 🛠️ Development

### Running Both Servers

Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd server
npm start
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

## 📦 Dependencies

### Backend
- express
- mongoose
- cors
- dotenv
- bcrypt
- jsonwebtoken

### Frontend
- react
- react-dom
- react-router-dom
- axios
- tailwindcss
- vite

## 🐛 Troubleshooting

1. **MongoDB Connection Error**: 
   - Verify your `MONGO_URI` in the `.env` file
   - Ensure your MongoDB Atlas IP whitelist includes your current IP
   - Check network connectivity

2. **JWT Token Errors**:
   - Ensure `JWT_SECRET` is set in `.env`
   - Clear localStorage and login again

3. **CORS Issues**:
   - Verify the server is running on port 5000
   - Check that the frontend proxy is configured correctly

## 📄 License

This project is open source and available for educational purposes.

## 👤 Author

Created as a full-stack finance management system demonstration.

---

**Happy Coding! 💻**

# Financial-Expenses-Management-System
