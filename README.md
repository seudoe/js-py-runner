# CodeRun - Online Code Compiler Platform

A modern, secure online code execution platform that supports Python and JavaScript. Built with React, Next.js, TypeScript, Node.js, and MongoDB.

## 🚀 Features

### Frontend
- **Modern UI**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Code Editor**: Monaco Editor with syntax highlighting and IntelliSense
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Real-time Execution**: Instant code execution with live output display

### Backend
- **Secure Execution**: Sandboxed code execution environment
- **RESTful API**: Well-documented API with Swagger/OpenAPI
- **Rate Limiting**: Protection against abuse with configurable limits
- **Data Persistence**: MongoDB integration for submission history
- **Error Handling**: Comprehensive error handling and logging

### Security Features
- **Input Validation**: Joi-based request validation
- **Code Sandboxing**: Secure execution environment with VM2 and process isolation
- **Rate Limiting**: IP-based rate limiting to prevent abuse
- **CORS Protection**: Configurable CORS policies
- **Helmet Security**: Security headers with Helmet.js

## 🛠 Tech Stack

### Frontend
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Monaco Editor (VS Code editor)
- Lucide React (icons)
- Axios (HTTP client)

### Backend
- Node.js with Express
- TypeScript
- MongoDB with Mongoose
- VM2 (secure JavaScript execution)
- Joi (validation)
- Swagger/OpenAPI (documentation)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- MongoDB (local or cloud)
- Python 3.x (for Python code execution)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd coderun-platform
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   
   Backend (.env):
   ```bash
   cp backend/.env.example backend/.env
   # Edit backend/.env with your configuration
   ```
   
   Frontend (.env.local):
   ```bash
   echo "NEXT_PUBLIC_API_URL=http://localhost:3001/api" > frontend/.env.local
   ```

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

5. **Run the application**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start individually
   npm run dev:frontend  # Frontend on http://localhost:3000
   npm run dev:backend   # Backend on http://localhost:3001
   ```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/coderun
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
EXECUTION_TIMEOUT=10000
MAX_OUTPUT_SIZE=10000
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## 📚 API Documentation

The API is fully documented with Swagger/OpenAPI. Once the backend is running, visit:
- **Swagger UI**: http://localhost:3001/api-docs
- **Health Check**: http://localhost:3001/health

### Key Endpoints

- `POST /api/run` - Execute code
- `POST /api/save` - Save code submission
- `GET /api/submissions` - Get submission history
- `GET /api/submissions/:id` - Get specific submission
- `DELETE /api/submissions/:id` - Delete submission

## 🔒 Security Considerations

### Code Execution Security
- **Sandboxed Environment**: Code runs in isolated VM contexts
- **Timeout Protection**: Execution time limits prevent infinite loops
- **Resource Limits**: Memory and output size restrictions
- **Dangerous Pattern Detection**: Blocks potentially harmful code patterns

### API Security
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Comprehensive request validation
- **CORS Protection**: Configurable cross-origin policies
- **Security Headers**: Helmet.js for security headers

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
```

### Backend (Railway/Heroku/DigitalOcean)
```bash
cd backend
npm run build
npm start
```

### Docker Deployment
```dockerfile
# Example Dockerfile for backend
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3001
CMD ["npm", "start"]
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests (if implemented)
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Monaco Editor for the excellent code editing experience
- VM2 for secure JavaScript execution
- The open-source community for the amazing tools and libraries

## 📞 Support

If you encounter any issues or have questions:
1. Check the [API documentation](http://localhost:3001/api-docs)
2. Review the console logs for error details
3. Open an issue on GitHub

---

**Happy Coding! 🎉**