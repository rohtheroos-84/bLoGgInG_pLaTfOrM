# !ZAP!ZAP!ZAP! - Comic-Themed Blog Platform

A full-stack blog application with a comic book theme, built with React, Node.js, Express, and MongoDB.

## 🚀 Features

- **Comic Book UI**: Fun, colorful interface with comic-style design
- **User Authentication**: Secure signup/login with JWT
- **Blog Management**: Create, edit, and manage blog posts
- **Admin Panel**: Review and approve/reject user submissions
- **Likes & Comments**: Interactive engagement features
- **Search & Trending**: Discover content easily
- **Responsive Design**: Works on all devices

## 🛠️ Tech Stack

### Frontend
- React 19
- React Router DOM
- Axios
- React Markdown
- Vite

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=7d
   PORT=4000
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 🔧 Environment Variables

Create a `.env` file in the backend directory:

```env
MONGO_URI=mongodb://localhost:27017/blog-app
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog-app

JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
PORT=4000
```

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Vercel)
1. Set environment variables in your hosting platform
2. Ensure MongoDB URI points to a cloud database (MongoDB Atlas)
3. Deploy the backend folder

### Frontend Deployment (Netlify/Vercel)
1. Update API base URL in `frontend/src/api/index.js`
2. Build the project: `npm run build`
3. Deploy the `dist` folder

## 📱 Usage

1. **Sign up** for a new account or **log in**
2. **Create blogs** using the "New Post" feature
3. **Browse** latest and trending stories
4. **Like and comment** on posts you enjoy
5. **Admins** can review and manage all content

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected routes and API endpoints
- Input validation and sanitization
- CORS protection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

If you have any questions or issues, please open an issue on GitHub.

---

Made with ❤️ and lots of ☕ by the BAR(Bhuwan, Aayush and Rohit)