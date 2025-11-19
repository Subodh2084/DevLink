# DevLink Frontend

A modern React TypeScript frontend for the DevLink social media platform, featuring a beautiful green and black theme with smooth animations.

## Features

- 🎨 **Modern UI/UX** - Beautiful green and black theme with smooth animations
- 🔐 **Authentication** - Complete login/signup system with JWT tokens
- 📝 **Post Management** - Create, read, update, and delete posts
- 💻 **Code Sharing** - Syntax-highlighted code blocks with language support
- 🏷️ **Tagging System** - Add and manage tags for posts
- 🔍 **Search & Filter** - Search posts by title, content, author, or tags
- ❤️ **Like System** - Like and dislike posts
- 💬 **Comments** - Comment system for posts
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- ⚡ **Real-time Updates** - Instant feedback and notifications

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Beautiful notifications
- **Lucide React** - Beautiful icons
- **React Syntax Highlighter** - Code syntax highlighting
- **Date-fns** - Date formatting utilities

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:3001`

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd devLink-frontend-service
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   └── SignupForm.tsx
│   ├── layout/
│   │   └── Navbar.tsx
│   ├── posts/
│   │   └── PostCard.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       └── Input.tsx
├── context/
│   └── AuthContext.tsx
├── pages/
│   ├── Home.tsx
│   └── CreatePost.tsx
├── services/
│   └── api.ts
├── types/
│   └── index.ts
├── App.tsx
└── index.tsx
```

## API Integration

The frontend integrates with your backend APIs:

- **Authentication**: `/auth/login`, `/auth/signup`, `/auth/logout`
- **Posts**: `/posts` (GET, POST, PATCH, DELETE)
- **User**: `/user` (GET)

## Features in Detail

### Authentication
- Secure JWT-based authentication
- Protected routes for authenticated users
- Automatic token refresh and logout
- Form validation with error handling

### Post Management
- Create posts with rich content
- Add code snippets with syntax highlighting
- Tag system for better organization
- Like/dislike functionality
- Real-time updates

### UI Components
- Reusable components with TypeScript
- Smooth animations with Framer Motion
- Responsive design for all screen sizes
- Dark theme with green accents

### Code Sharing
- Syntax highlighting for multiple languages
- Collapsible code blocks
- Language detection and formatting
- Copy-to-clipboard functionality

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:3001
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the repository or contact the development team. 