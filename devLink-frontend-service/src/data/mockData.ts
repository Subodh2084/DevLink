import { Post } from '../types';

export const mockPosts: Post[] = [
  {
    _id: '1',
    name: 'Alex Chen',
    title: 'Building a Modern React App with TypeScript',
    body: 'Just finished building this amazing React application with TypeScript! The combination of type safety and modern React features makes development so much more enjoyable. Here are some key insights I learned along the way...',
    tags: [
      { tagsName: 'React' },
      { tagsName: 'TypeScript' },
      { tagsName: 'Frontend' }
    ],
    code: {
      language: 'typescript',
      sample: `import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface User {
  id: string;
  name: string;
  email: string;
}

const UserProfile: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/user');
      const userData = await response.json();
      setUser(userData);
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="user-profile"
    >
      <h2>{user?.name}</h2>
      <p>{user?.email}</p>
    </motion.div>
  );
};

export default UserProfile;`
    },
    likes: 42,
    dislikes: 2,
    comments: [
      {
        _id: 'c1',
        postId: '1',
        userId: 'user1',
        authorName: 'Sarah Johnson',
        content: 'Great work! TypeScript really makes a difference in large codebases. I especially love the interface definitions you used here.',
        likes: 8,
        dislikes: 0,
        replies: [
          {
            _id: 'r1',
            commentId: 'c1',
            userId: 'user2',
            authorName: 'Mike Rodriguez',
            content: 'Totally agree! The type safety is a game-changer.',
            likes: 3,
            dislikes: 0,
            createdAt: '2024-01-15T10:35:00Z',
            updatedAt: '2024-01-15T10:35:00Z'
          },
          {
            _id: 'r2',
            commentId: 'c1',
            userId: 'user3',
            authorName: 'Emma Wilson',
            content: 'Have you tried using Zod for runtime validation as well?',
            likes: 5,
            dislikes: 1,
            createdAt: '2024-01-15T10:40:00Z',
            updatedAt: '2024-01-15T10:40:00Z'
          }
        ],
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-15T10:30:00Z'
      },
      {
        _id: 'c2',
        postId: '1',
        userId: 'user2',
        authorName: 'David Kim',
        content: 'Love the animations with Framer Motion! The motion.div wrapper is so clean.',
        likes: 12,
        dislikes: 1,
        replies: [
          {
            _id: 'r3',
            commentId: 'c2',
            userId: 'user4',
            authorName: 'Alex Chen',
            content: 'Thanks! Framer Motion is amazing for creating smooth animations.',
            likes: 7,
            dislikes: 0,
            createdAt: '2024-01-15T11:20:00Z',
            updatedAt: '2024-01-15T11:20:00Z'
          }
        ],
        createdAt: '2024-01-15T11:15:00Z',
        updatedAt: '2024-01-15T11:15:00Z'
      },
      {
        _id: 'c3',
        postId: '1',
        userId: 'user5',
        authorName: 'Lisa Park',
        content: 'This is exactly what I needed for my project! Thanks for sharing the code.',
        likes: 6,
        dislikes: 0,
        replies: [],
        createdAt: '2024-01-15T12:00:00Z',
        updatedAt: '2024-01-15T12:00:00Z'
      }
    ],
    createdAt: '2024-01-15T09:00:00Z',
    updatedAt: '2024-01-15T09:00:00Z'
  },
  {
    _id: '2',
    name: 'Sarah Johnson',
    title: 'My Journey with Node.js and Express',
    body: 'After months of learning, I finally built my first full-stack application! The combination of Node.js and Express is incredibly powerful. Here are some lessons learned and best practices I discovered...',
    tags: [
      { tagsName: 'Node.js' },
      { tagsName: 'Express' },
      { tagsName: 'Backend' }
    ],
    code: {
      language: 'javascript',
      sample: `const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Routes
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/posts', async (req, res) => {
  try {
    const newPost = new Post(req.body);
    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(400).json({ message: 'Invalid data' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});`
    },
    likes: 28,
    dislikes: 1,
    comments: [
      {
        _id: 'c4',
        postId: '2',
        userId: 'user3',
        authorName: 'Mike Rodriguez',
        content: 'This is exactly what I needed! Thanks for sharing. The middleware setup is really clean.',
        likes: 9,
        dislikes: 0,
        replies: [
          {
            _id: 'r4',
            commentId: 'c4',
            userId: 'user6',
            authorName: 'Sarah Johnson',
            content: 'Glad it helped! Middleware is key for keeping your routes clean.',
            likes: 4,
            dislikes: 0,
            createdAt: '2024-01-14T17:00:00Z',
            updatedAt: '2024-01-14T17:00:00Z'
          }
        ],
        createdAt: '2024-01-14T16:45:00Z',
        updatedAt: '2024-01-14T16:45:00Z'
      },
      {
        _id: 'c5',
        postId: '2',
        userId: 'user7',
        authorName: 'Tom Anderson',
        content: 'Have you tried using async/await with error handling? It makes the code even cleaner.',
        likes: 7,
        dislikes: 2,
        replies: [],
        createdAt: '2024-01-14T17:30:00Z',
        updatedAt: '2024-01-14T17:30:00Z'
      }
    ],
    createdAt: '2024-01-14T15:30:00Z',
    updatedAt: '2024-01-14T15:30:00Z'
  },
  {
    _id: '3',
    name: 'Mike Rodriguez',
    title: 'CSS Grid vs Flexbox: When to Use What',
    body: 'After working with both CSS Grid and Flexbox extensively, I wanted to share my thoughts on when to use each. Both are powerful layout tools, but they serve different purposes...',
    tags: [
      { tagsName: 'CSS' },
      { tagsName: 'Grid' },
      { tagsName: 'Flexbox' },
      { tagsName: 'Layout' }
    ],
    likes: 35,
    dislikes: 3,
    comments: [
      {
        _id: 'c6',
        postId: '3',
        userId: 'user4',
        authorName: 'Emma Wilson',
        content: 'This comparison is spot on! Grid for 2D layouts, Flexbox for 1D. Great explanation!',
        likes: 15,
        dislikes: 1,
        replies: [
          {
            _id: 'r5',
            commentId: 'c6',
            userId: 'user8',
            authorName: 'Mike Rodriguez',
            content: 'Exactly! That\'s the key distinction that many developers miss.',
            likes: 8,
            dislikes: 0,
            createdAt: '2024-01-13T14:30:00Z',
            updatedAt: '2024-01-13T14:30:00Z'
          }
        ],
        createdAt: '2024-01-13T14:20:00Z',
        updatedAt: '2024-01-13T14:20:00Z'
      },
      {
        _id: 'c7',
        postId: '3',
        userId: 'user5',
        authorName: 'David Kim',
        content: 'Great explanation! This cleared up a lot of confusion for me. Do you have any examples of when to combine both?',
        likes: 11,
        dislikes: 0,
        replies: [
          {
            _id: 'r6',
            commentId: 'c7',
            userId: 'user9',
            authorName: 'Mike Rodriguez',
            content: 'Absolutely! I often use Grid for the overall layout and Flexbox for the content within each grid area.',
            likes: 6,
            dislikes: 0,
            createdAt: '2024-01-13T15:20:00Z',
            updatedAt: '2024-01-13T15:20:00Z'
          }
        ],
        createdAt: '2024-01-13T15:10:00Z',
        updatedAt: '2024-01-13T15:10:00Z'
      }
    ],
    createdAt: '2024-01-13T13:00:00Z',
    updatedAt: '2024-01-13T13:00:00Z'
  },
  {
    _id: '4',
    name: 'Emma Wilson',
    title: 'Getting Started with Docker for Development',
    body: 'Docker has completely changed how I approach development. The ability to have consistent environments across different machines is a game-changer. Here\'s a beginner-friendly guide...',
    tags: [
      { tagsName: 'Docker' },
      { tagsName: 'DevOps' },
      { tagsName: 'Development' }
    ],
    code: {
      language: 'dockerfile',
      sample: `# Use the official Node.js runtime as the base image
FROM node:18-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy the rest of the application code
COPY . .

# Expose the port the app runs on
EXPOSE 3000

# Define the command to run the app
CMD ["npm", "start"]`
    },
    likes: 19,
    dislikes: 0,
    comments: [
      {
        _id: 'c8',
        postId: '4',
        userId: 'user10',
        authorName: 'Alex Chen',
        content: 'This is a great introduction to Docker! The multi-stage builds are really powerful.',
        likes: 5,
        dislikes: 0,
        replies: [],
        createdAt: '2024-01-12T12:00:00Z',
        updatedAt: '2024-01-12T12:00:00Z'
      }
    ],
    createdAt: '2024-01-12T11:00:00Z',
    updatedAt: '2024-01-12T11:00:00Z'
  },
  {
    _id: '5',
    name: 'David Kim',
    title: 'Building RESTful APIs with Python Flask',
    body: 'Flask is such a lightweight and flexible framework for building APIs. I recently built a complete REST API and wanted to share the patterns and best practices I used...',
    tags: [
      { tagsName: 'Python' },
      { tagsName: 'Flask' },
      { tagsName: 'API' },
      { tagsName: 'Backend' }
    ],
    code: {
      language: 'python',
      sample: `from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import uuid

app = Flask(__name__)
CORS(app)

# In-memory storage (replace with database in production)
posts = []

@app.route('/api/posts', methods=['GET'])
def get_posts():
    return jsonify(posts)

@app.route('/api/posts', methods=['POST'])
def create_post():
    data = request.get_json()
    
    new_post = {
        'id': str(uuid.uuid4()),
        'title': data['title'],
        'content': data['content'],
        'author': data['author'],
        'created_at': datetime.utcnow().isoformat(),
        'likes': 0,
        'comments': []
    }
    
    posts.append(new_post)
    return jsonify(new_post), 201

@app.route('/api/posts/<post_id>/like', methods=['POST'])
def like_post(post_id):
    for post in posts:
        if post['id'] == post_id:
            post['likes'] += 1
            return jsonify({'likes': post['likes']})
    
    return jsonify({'error': 'Post not found'}), 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)`
    },
    likes: 31,
    dislikes: 2,
    comments: [
      {
        _id: 'c9',
        postId: '5',
        userId: 'user6',
        authorName: 'Lisa Park',
        content: 'Clean and simple! Flask is perfect for quick APIs. Have you tried FastAPI for better performance?',
        likes: 8,
        dislikes: 1,
        replies: [
          {
            _id: 'r7',
            commentId: 'c9',
            userId: 'user11',
            authorName: 'David Kim',
            content: 'Yes! FastAPI is amazing for async operations. I\'ll share a comparison post soon.',
            likes: 4,
            dislikes: 0,
            createdAt: '2024-01-11T10:00:00Z',
            updatedAt: '2024-01-11T10:00:00Z'
          }
        ],
        createdAt: '2024-01-11T09:30:00Z',
        updatedAt: '2024-01-11T09:30:00Z'
      }
    ],
    createdAt: '2024-01-11T08:00:00Z',
    updatedAt: '2024-01-11T08:00:00Z'
  }
]; 