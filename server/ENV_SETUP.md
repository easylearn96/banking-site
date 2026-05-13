# Environment Variables Setup

To fix the 500 Internal Server Error, you need to create a `.env` file in the `server` directory with the following variables:

## Required Environment Variables

Create a file named `.env` in the `server` directory with the following content:

```env
# MongoDB Connection String
# For local MongoDB (default):
MONGO_URI=mongodb://localhost:27017/banking

# For MongoDB Atlas (cloud):
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/banking

# JWT Secret Key (generate a random string)
# You can generate one using: openssl rand -base64 32
JWT_SECRET_KEY=your-secret-key-change-this-in-production

# Email Configuration (optional - for sending emails)
# Gmail App Password: https://support.google.com/accounts/answer/185833
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Server Port (optional, defaults to 7003)
PORT=7003
```

## Quick Setup Steps

1. **Create `.env` file** in the `server` directory
2. **Set MONGO_URI**:
   - If using local MongoDB: `mongodb://localhost:27017/banking`
   - Make sure MongoDB is running on your system
3. **Set JWT_SECRET_KEY**: Use any random string (e.g., `my-secret-key-123`)
4. **Restart the server** after creating the `.env` file

## Testing MongoDB Connection

Make sure MongoDB is running:
- **Windows**: Check if MongoDB service is running in Services
- **Mac/Linux**: Run `mongod` or check with `brew services list` (if using Homebrew)

## Common Issues

- **500 Error**: Usually means MongoDB is not connected or MONGO_URI is missing
- **Connection refused**: MongoDB is not running
- **Authentication failed**: Wrong MongoDB credentials
