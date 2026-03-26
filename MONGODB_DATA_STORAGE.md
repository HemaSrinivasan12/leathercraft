# MongoDB Data Storage for LeatherCraft

## 🗄️ **Database Structure**

### **Database Name**: `leathercraft`

### **Collections**:

#### 1. **messages** Collection
```javascript
{
  _id: ObjectId,
  user: String,        // "User" or "Bot"
  text: String,        // Message content
  timestamp: Date,     // When message was sent
  isBot: Boolean       // true for bot messages, false for user messages
}
```

#### 2. **formsubmissions** Collection
```javascript
{
  _id: ObjectId,
  name: String,        // User's name
  email: String,       // User's email
  message: String,     // Form message content
  type: String,        // "contact", "feedback", etc.
  timestamp: Date       // When form was submitted
}
```

## 📍 **Where Data Gets Stored**

### **Chat Messages**:
- **Location**: `leathercraft.messages` collection
- **Stored**: Every user message and bot response
- **Fields**: user, text, timestamp, isBot
- **Example**:
```javascript
{
  "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
  "user": "User",
  "text": "What bags do you have?",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "isBot": false
}
```

### **Contact Form Submissions**:
- **Location**: `leathercraft.formsubmissions` collection
- **Stored**: All contact form, feedback form submissions
- **Fields**: name, email, message, type, timestamp
- **Example**:
```javascript
{
  "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I love your products!",
  "type": "contact",
  "timestamp": "2024-01-15T11:00:00.000Z"
}
```

## 🔧 **MongoDB Connection**

### **Connection String**:
```
mongodb://localhost:27017/leathercraft
```

### **Environment Variable**:
```bash
MONGODB_URI=mongodb://localhost:27017/leathercraft
```

## 📊 **Data Flow**

1. **Chat Messages**:
   - User sends message → Socket.IO → Server → MongoDB
   - Bot generates response → MongoDB → Socket.IO → User

2. **Form Submissions**:
   - User fills form → POST request → Server → MongoDB
   - Success response → User notification

## 🛠️ **MongoDB Setup Commands**

### **Install MongoDB**:
```bash
# Windows
# Download and install from mongodb.com

# Start MongoDB Service
net start MongoDB
```

### **Access Database**:
```bash
# Connect to MongoDB
mongosh

# Switch to leathercraft database
use leathercraft

# View all collections
show collections

# View chat messages
db.messages.find().pretty()

# View form submissions
db.formsubmissions.find().pretty()
```

## 🔄 **Fallback System**

The application includes a smart fallback system:
- **Primary**: MongoDB storage
- **Fallback**: In-memory storage if MongoDB fails
- **Seamless**: No interruption in service

## 📈 **Data Usage**

### **Chat Analytics**:
- Total conversations
- Common questions
- Bot response accuracy
- Peak usage times

### **Form Analytics**:
- Contact requests
- Feedback submissions
- Customer inquiries
- Response rates

## 🔒 **Data Security**

- All data stored locally by default
- No external API calls for storage
- GDPR compliant data handling
- Optional encryption for sensitive data

## 🚀 **Production Deployment**

For production, consider:
- MongoDB Atlas (cloud hosting)
- Replica sets for redundancy
- Regular backups
- Index optimization
- Connection pooling
