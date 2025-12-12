# E-commerce Backend with Firebase

This is the backend for the E-commerce application built with Node.js, Express, and Firebase Firestore.

## Features

- **User Authentication**: JWT-based authentication with email/password
- **Product Management**: CRUD operations for products with image uploads
- **Order Processing**: Complete order lifecycle management
- **Reviews & Ratings**: Product reviews with ratings
- **Admin Dashboard**: Protected admin routes for managing products and orders
- **File Uploads**: Image uploads with size and type validation
- **Real-time Updates**: Using Firebase's real-time database capabilities
- **Security**: Role-based access control and input validation

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase Project with Firestore Database
- Firebase Admin SDK Service Account

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-website/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

3. **Set up Firebase**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Firestore Database
   - Go to Project Settings > Service Accounts
   - Click "Generate new private key" to download the service account JSON

4. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update the Firebase configuration with your service account details
   - Set your JWT secret and other configurations

5. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

## Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
# Server
PORT=5000
NODE_ENV=development

# Firebase
FIREBASE_DATABASE_URL=your-firebase-database-url
FIREBASE_SERVICE_ACCOUNT={
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "your-private-key-id",
  "private_key": "-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n",
  "client_email": "your-client-email@your-project.iam.gserviceaccount.com",
  "client_id": "your-client-id"
}

# JWT
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
JWT_COOKIE_EXPIRE=30

# File Upload
FILE_UPLOAD_PATH=./public/uploads
MAX_FILE_UPLOAD=2000000 # 2MB
```

## API Documentation

API documentation is available at `http://localhost:5000/api-docs` when running in development mode.

## Project Structure

```
backend/
├── config/           # Configuration files
├── controllers/      # Route controllers
├── middleware/       # Custom middleware
├── models/           # Database models
├── public/           # Public files
├── routes/           # API routes
├── utils/            # Utility functions
├── .env.example      # Environment variables example
├── package.json      # Project dependencies
└── server.js         # Application entry point
```

## Deployment

1. **Prepare for production**
   - Set `NODE_ENV=production` in your `.env` file
   - Update CORS and other security settings as needed
   - Configure your production Firebase project

2. **Deploy to your preferred hosting service**
   - Heroku
   - Google Cloud Run
   - AWS Elastic Beanstalk
   - or any Node.js compatible hosting

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
   - Update the values in `.env`

4. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

Create a `.env` file in the root directory and add the following:

```
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/ecommerce

# JWT
JWT_SECRET=your_jwt_secret_key_here
JWT_COOKIE_EXPIRE=30
JWT_EXPIRE=30d

# File Upload
FILE_UPLOAD_PATH=./public/uploads
MAX_FILE_UPLOAD=1000000 # 1MB
```

## API Documentation

### Authentication

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user
- `PUT /api/v1/auth/updatedetails` - Update user details
- `PUT /api/v1/auth/updatepassword` - Update password
- `GET /api/v1/auth/logout` - Logout user / clear cookie

### Products

- `GET /api/v1/products` - Get all products
- `GET /api/v1/products/:id` - Get single product
- `POST /api/v1/products` - Create new product (admin)
- `PUT /api/v1/products/:id` - Update product (admin)
- `DELETE /api/v1/products/:id` - Delete product (admin)
- `PUT /api/v1/products/:id/photo` - Upload product photo (admin)

### Orders

- `GET /api/v1/orders` - Get all orders (admin)
- `POST /api/v1/orders` - Create new order
- `GET /api/v1/orders/myorders` - Get logged in user orders
- `GET /api/v1/orders/:id` - Get order by ID
- `PUT /api/v1/orders/:id/pay` - Update order to paid
- `PUT /api/v1/orders/:id/deliver` - Update order to delivered (admin)

### Reviews

- `GET /api/v1/reviews` - Get all reviews
- `GET /api/v1/reviews/:id` - Get single review
- `POST /api/v1/products/:productId/reviews` - Add review
- `PUT /api/v1/reviews/:id` - Update review
- `DELETE /api/v1/reviews/:id` - Delete review

## Security

- Helmet for security headers
- XSS protection
- Rate limiting
- HTTP parameter pollution protection
- Data sanitization
- Secure HTTP headers

## Deployment

1. Set `NODE_ENV` to `production`
2. Update MongoDB connection string
3. Set up a process manager (PM2 recommended)
4. Set up a reverse proxy (Nginx/Apache)
5. Configure SSL

## License

This project is licensed under the MIT License.
