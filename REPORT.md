# AI-Powered Content Generator - Project Report

## 1. Project Overview

The AI-Powered Content Generator is a full-stack SaaS-style web application built with Next.js. It allows authenticated users to generate AI content, manage prompt history, save generated documents, preview Markdown, and export content in multiple formats.

The project is designed as a resume-ready production-style application with authentication, protected routes, database persistence, modular architecture, reusable UI components, and a professional dashboard experience.

## 2. Objective

The main objective of this project is to build a modern AI writing platform that demonstrates:

- Full-stack web development skills
- Authentication and protected routing
- Database schema design
- API route development
- AI API integration
- Dashboard UI development
- Markdown editing and export features
- Clean project organization using TypeScript

## 3. Tech Stack

### Frontend

- Next.js 15 App Router
- React
- TypeScript
- Tailwind CSS
- shadcn-style reusable UI components
- React Hook Form
- Zod validation
- next-themes for dark/light mode
- Sonner for toast notifications
- Lucide React icons

### Backend

- Next.js Route Handlers
- MongoDB
- Mongoose
- JWT authentication
- bcrypt password hashing

### AI

- Gemini API
- Replaceable AI provider service layer for future OpenAI integration

### Other Features

- Markdown preview
- PDF export
- Markdown export
- Plain text export
- Responsive dashboard layout
- Protected application routes

## 4. Main Features

## 4.1 Authentication

The application includes complete authentication functionality.

Implemented features:

- User signup
- User login
- User logout
- JWT-based authentication
- HTTP-only auth cookie
- Password hashing using bcrypt
- Protected dashboard routes
- Session persistence
- Profile page
- Input validation using Zod

Authentication routes:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

## 4.2 Dashboard

After login, the user can access a professional dashboard with navigation and statistics.

Dashboard includes:

- Sidebar navigation
- Top navbar
- User avatar
- Theme toggle
- Search input
- Notifications button
- Dashboard cards

Dashboard cards display:

- Total prompts
- Documents generated
- Saved documents
- AI usage statistics

Sidebar links:

- Dashboard
- AI Writer
- History
- Saved Documents
- Profile
- Settings

## 4.3 AI Writer

The AI Writer supports multiple generation modes.

### Blog Generator

Inputs:

- Topic
- Tone
- Length
- Target audience

Output:

- Complete Markdown-formatted blog article

### Email Generator

Inputs:

- Recipient
- Purpose
- Tone

Output:

- Professional email with subject and body

### Code Explainer

Inputs:

- Programming language
- Code snippet

Output:

- Line-by-line explanation
- Complexity analysis
- Improvement suggestions

### Custom Prompt

Inputs:

- Any custom user prompt

Output:

- AI-generated Markdown response

AI Writer actions:

- Generate content
- Copy response
- Save response as document
- Export response
- Edit generated Markdown

## 4.4 Prompt History

Every successful AI generation is saved in prompt history.

Each history item stores:

- Prompt
- AI response
- Category
- Date
- Estimated tokens used
- Favorite status

History features:

- Search prompts and responses
- Filter by category
- Favorite items
- Delete items
- Copy prompt
- Copy response

Routes:

- `GET /api/history`
- `PATCH /api/history/:id`
- `DELETE /api/history/:id`

## 4.5 Saved Documents

Users can save AI responses as reusable documents.

Each document stores:

- Title
- Content
- Folder
- Favorite status
- Last updated date

Document features:

- Search documents
- Filter by folder
- Rename document
- Move document to folder
- Edit document content
- Duplicate document
- Delete document
- Favorite document
- Export document

Routes:

- `GET /api/documents`
- `POST /api/documents`
- `PATCH /api/documents/:id`
- `DELETE /api/documents/:id`

## 4.6 Markdown Editor

The project includes a Markdown editor with live preview support.

Supported Markdown features:

- Headings
- Paragraphs
- Lists
- Tables
- Code blocks
- Images
- GitHub-flavored Markdown
- Syntax highlighting

## 4.7 Export

Generated or saved content can be exported as:

- PDF
- Markdown
- Plain text

PDF export is implemented without vulnerable third-party PDF packages. A lightweight client-side text PDF generator is used.

## 5. Database Design

## 5.1 User Schema

Fields:

- `name`
- `email`
- `password`
- `createdAt`
- `updatedAt`

Purpose:

Stores registered user accounts. Passwords are hashed before saving.

## 5.2 Prompt Schema

Fields:

- `userId`
- `prompt`
- `response`
- `category`
- `tokensUsed`
- `favorite`
- `createdAt`
- `updatedAt`

Purpose:

Stores AI generation history for each user.

## 5.3 Document Schema

Fields:

- `userId`
- `title`
- `content`
- `folder`
- `favorite`
- `createdAt`
- `updatedAt`

Purpose:

Stores saved AI responses as reusable user documents.

## 6. Project Folder Structure

```text
app/
  api/
    ai/
    auth/
    documents/
    history/
  (auth)/
  (app)/
components/
  dashboard/
  documents/
  history/
  ui/
  writer/
hooks/
lib/
models/
services/
  ai/
types/
middleware.ts
```

Important folders:

- `app`: Next.js routes, pages, layouts, and API route handlers
- `components`: Reusable UI and feature components
- `lib`: Database, auth, validators, and utility functions
- `models`: Mongoose schemas
- `services`: AI provider abstraction
- `hooks`: Reusable React hooks
- `types`: Shared TypeScript types

## 7. API Routes

### Authentication

```text
POST /api/auth/signup
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

### AI

```text
POST /api/ai/blog
POST /api/ai/email
POST /api/ai/explain
POST /api/ai/custom
```

### History

```text
GET    /api/history
PATCH  /api/history/:id
DELETE /api/history/:id
```

### Documents

```text
GET    /api/documents
POST   /api/documents
PATCH  /api/documents/:id
DELETE /api/documents/:id
```

## 8. Security Features

Implemented security practices:

- Password hashing with bcrypt
- JWT authentication
- HTTP-only auth cookie
- Protected routes using middleware
- Server-side user verification
- Zod input validation
- Environment variables for secrets
- `.env.local` ignored by Git
- No API keys committed to the repository

## 9. Environment Variables

Create a `.env.local` file using `.env.example`.

Required variables:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/ai-content-generator
JWT_SECRET=replace-with-a-long-random-secret
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-1.5-flash
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Notes:

- MongoDB must be running locally or hosted on MongoDB Atlas.
- Gemini API key is required for AI generation.
- Signup and login require a working MongoDB connection.

## 10. How to Run the Project

Install dependencies:

```bash
npm install
```

Start MongoDB locally:

```bash
mongod --dbpath data/db --bind_ip 127.0.0.1 --port 27017
```

Start the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:3000
```

Build for production:

```bash
npm run build
```

## 11. Testing and Verification

The project was verified with:

```bash
npm run build
```

Build result:

- Compilation successful
- TypeScript validation successful
- Next.js route generation successful
- Production build completed

## 12. Git Commit History

The project was organized into logical commits:

```text
14adce7 chore: scaffold next ai content app
fd52be0 feat: add auth data models and api routes
4a2ab12 feat: build authenticated dashboard shell
10c4060 feat: add ai writer history documents and export
```

More commits can be created before uploading to GitHub if the repository needs 8-10 smaller commits.

## 13. Resume Description

Project title:

AI-Powered Content Generator

Resume summary:

Built a full-stack AI content generation SaaS using Next.js, TypeScript, MongoDB, JWT authentication, and Gemini API. Implemented authenticated dashboards, AI writing modes, prompt history, saved documents, Markdown editing, and export functionality.

Resume bullet points:

- Developed a full-stack AI writing platform with Next.js 15, TypeScript, Tailwind CSS, MongoDB, and Mongoose.
- Implemented secure JWT authentication with bcrypt password hashing, HTTP-only cookies, protected routes, and session persistence.
- Integrated Gemini API through a modular provider service designed for future OpenAI replacement.
- Built AI generation workflows for blogs, emails, code explanations, and custom prompts with persistent prompt history.
- Created a document management system with folders, favorites, duplicate, delete, Markdown preview, and export to PDF, Markdown, and text.
- Designed a responsive SaaS dashboard with dark/light mode, reusable components, toast notifications, and professional navigation.

## 14. Future Improvements

Possible future upgrades:

- Real streaming response from Gemini streaming API
- MongoDB Atlas deployment
- Vercel deployment
- OpenAI provider implementation
- Redis-backed rate limiting
- Usage quota system
- Team workspaces
- Billing and subscription support
- Advanced analytics dashboard
- Rich text editor mode
- Automated tests with Playwright and Vitest

## 15. Conclusion

This project demonstrates a strong full-stack skill set using modern web technologies. It includes authentication, database persistence, AI integration, reusable UI architecture, dashboard design, Markdown support, export functionality, and clean TypeScript code organization.

It is suitable as a resume project because it shows both frontend and backend development ability, as well as practical product thinking around user workflows, security, and content management.
