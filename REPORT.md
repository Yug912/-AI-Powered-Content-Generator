# AI-Powered Content Generator - Detailed Project Report

## 1. Project Overview

The AI-Powered Content Generator is a full-stack SaaS-style web application built with Next.js, TypeScript, MongoDB, and Gemini API. The application allows users to create an account, log in securely, generate AI-powered content, save generated responses, manage prompt history, edit Markdown documents, and export content in multiple formats.

The project is designed to look and behave like a real productivity product rather than a simple demo. It includes authentication, protected dashboard pages, database persistence, reusable components, AI integration, form validation, dark/light mode, and a clean folder structure.

This project is suitable for a resume because it demonstrates both frontend and backend skills. It also shows practical product thinking: users can generate content, review past work, save useful outputs, organize documents, and export final content.

## 2. Problem Statement

Many users need to create written content quickly, such as blog posts, professional emails, code explanations, and custom written responses. A basic AI prompt interface is useful, but it becomes limited when users cannot save, organize, reuse, or export their generated content.

This project solves that problem by providing a complete AI writing workspace with:

- User authentication
- Multiple AI generation modes
- Prompt history
- Saved documents
- Markdown editing
- Export options
- Dashboard analytics

Instead of only sending a prompt to an AI API, the application provides a complete workflow around AI-generated content.

## 3. Project Objectives

The main objectives of this project are:

- Build a modern full-stack web application using Next.js App Router.
- Implement secure authentication using JWT and bcrypt.
- Store users, prompt history, and documents in MongoDB.
- Integrate Gemini API for AI content generation.
- Keep the AI provider replaceable so OpenAI can be added later.
- Create a professional dashboard UI with responsive design.
- Support Markdown preview and editing.
- Allow users to export generated content as PDF, Markdown, and plain text.
- Use TypeScript, validation, reusable components, and clean architecture.

## 4. Technology Stack

## 4.1 Frontend Technologies

### Next.js 15

Next.js is used as the main application framework. The project uses the App Router, which provides modern routing, layouts, nested routes, server components, and route handlers.

Used for:

- Page routing
- Layout management
- API route handlers
- Middleware
- Production build optimization

### React

React is used to build interactive UI components such as authentication forms, the AI Writer, document editor, history list, theme toggle, mobile sidebar, and dashboard controls.

### TypeScript

TypeScript is used across the project to improve reliability and maintainability. Shared types are defined for users, prompts, documents, and AI categories.

Benefits:

- Better autocomplete
- Safer API usage
- Fewer runtime errors
- Easier refactoring

### Tailwind CSS

Tailwind CSS is used for styling the application. It allows fast UI development with utility classes and supports responsive design, dark mode, spacing, borders, typography, and layout.

### shadcn-style UI Components

The project includes reusable UI primitives inspired by shadcn/ui, such as:

- Button
- Card
- Input
- Textarea
- Select
- Skeleton

These components keep the UI consistent and reduce duplicated styling.

### React Hook Form and Zod

React Hook Form manages form state, while Zod validates user inputs.

Used in:

- Signup form
- Login form
- AI request validation
- Document validation

## 4.2 Backend Technologies

### Next.js Route Handlers

Route Handlers are used to create backend API endpoints inside the Next.js app.

Used for:

- Authentication APIs
- AI generation APIs
- Prompt history APIs
- Document management APIs

### MongoDB

MongoDB stores persistent data for the application.

Collections:

- Users
- Prompts
- Documents

### Mongoose

Mongoose is used to define schemas and interact with MongoDB in a structured way.

Benefits:

- Schema definitions
- Model-based queries
- Timestamps
- Validation at database model level

### JWT Authentication

JWT is used to create signed authentication tokens. The token stores basic user identity information and is saved in an HTTP-only cookie.

### bcrypt

bcrypt is used to hash passwords before saving them in the database. Plain text passwords are never stored.

## 4.3 AI Technology

### Gemini API

Gemini API is used to generate content for:

- Blog articles
- Emails
- Code explanations
- Custom prompts

The project uses a service abstraction so the AI provider can be changed later.

Current provider:

```text
GeminiProvider
```

Future provider example:

```text
OpenAIProvider
```

This design avoids tightly coupling the app to one AI company.

## 5. System Architecture

The application follows a modular full-stack architecture.

```text
User Browser
    |
    | React UI / Next.js Pages
    |
Next.js App Router
    |
    | Route Handlers
    |
Business Logic / Validation / Auth
    |
    | Mongoose
    |
MongoDB Database

AI Routes
    |
AI Provider Service
    |
Gemini API
```

## 5.1 Request Flow Example: Signup

1. User enters name, email, and password.
2. React Hook Form collects form data.
3. Zod validates the input.
4. Frontend sends a POST request to `/api/auth/signup`.
5. Server validates request body again.
6. Server checks if the email already exists.
7. Password is hashed using bcrypt.
8. User is saved in MongoDB.
9. JWT token is generated.
10. Token is stored in an HTTP-only cookie.
11. User is redirected to the dashboard.

## 5.2 Request Flow Example: AI Generation

1. User selects a generation mode in AI Writer.
2. User fills the required fields.
3. Frontend sends request to the correct AI route.
4. Route verifies the logged-in user.
5. Server validates input using Zod.
6. Server builds a structured AI prompt.
7. Gemini provider sends the prompt to Gemini API.
8. AI response is returned.
9. Prompt and response are saved in MongoDB.
10. Response is displayed in the Markdown editor.

## 5.3 Request Flow Example: Save Document

1. User generates or edits AI content.
2. User clicks Save.
3. Frontend sends title, content, and folder to `/api/documents`.
4. Server verifies the current user.
5. Server validates document data.
6. Document is saved with the user ID.
7. User can later search, edit, duplicate, delete, or export the document.

## 6. Authentication System

Authentication is one of the most important parts of this project.

## 6.1 Signup

Signup allows a new user to create an account.

Input fields:

- Name
- Email
- Password

Validation rules:

- Name must contain at least 2 characters.
- Email must be valid.
- Password must contain at least 8 characters.

Security behavior:

- Existing emails are rejected.
- Password is hashed using bcrypt.
- JWT token is generated after successful signup.
- Auth token is saved as an HTTP-only cookie.

## 6.2 Login

Login verifies an existing user.

Steps:

- Find user by email.
- Compare entered password with hashed password.
- Generate JWT if credentials are correct.
- Store JWT in cookie.

Invalid credentials return an error without exposing whether the email or password was wrong.

## 6.3 Logout

Logout clears the authentication cookie.

Route:

```text
POST /api/auth/logout
```

## 6.4 Protected Routes

Protected routes are handled using middleware.

Protected pages:

- `/dashboard`
- `/writer`
- `/history`
- `/documents`
- `/profile`
- `/settings`

If a user visits these routes without a token, they are redirected to `/login`.

## 6.5 Session Persistence

Because the JWT token is stored in a cookie, the session persists after page refresh. The `/api/auth/me` route is used by the dashboard shell to load the current user.

## 7. Dashboard Module

The dashboard is the main authenticated workspace.

## 7.1 Sidebar

The sidebar provides navigation between important sections.

Links:

- Dashboard
- AI Writer
- History
- Saved Documents
- Profile
- Settings

It is responsive and supports mobile opening/closing.

## 7.2 Top Navbar

The top navbar includes:

- Search input
- Notifications button
- Dark/light theme toggle
- User avatar
- Logout action

The navbar gives the application a professional SaaS dashboard feel.

## 7.3 Dashboard Statistics

The dashboard displays user-specific statistics:

- Total prompts
- Documents generated
- Saved documents
- Favorite generations

These values are calculated from MongoDB using the logged-in user's ID.

## 8. AI Writer Module

The AI Writer is the core feature of the application.

## 8.1 Blog Generator

The Blog Generator creates complete article-style content.

Inputs:

- Topic
- Tone
- Length
- Target audience

Prompt design:

The server builds a structured prompt asking the AI to include a title, introduction, useful sections, bullet points where helpful, and a conclusion.

Example use case:

```text
Topic: Benefits of remote work
Tone: Professional
Length: Medium
Audience: Startup founders
```

## 8.2 Email Generator

The Email Generator creates professional emails.

Inputs:

- Recipient
- Purpose
- Tone

Output format:

- Subject line
- Email body

Example use case:

```text
Recipient: Hiring manager
Purpose: Follow up after interview
Tone: Polite and confident
```

## 8.3 Code Explainer

The Code Explainer helps users understand code.

Inputs:

- Programming language
- Code snippet

Output includes:

- Line-by-line explanation
- Complexity analysis
- Suggestions for improvement

This is useful for students, developers, and interview preparation.

## 8.4 Custom Prompt

The Custom Prompt mode allows users to ask anything.

Examples:

- Rewrite text in a formal tone.
- Summarize notes.
- Create a product description.
- Generate social media captions.

## 8.5 AI Provider Abstraction

The AI service is intentionally separated from API routes.

Main files:

```text
services/ai/types.ts
services/ai/gemini.ts
services/ai/index.ts
```

This makes the code easier to maintain. If the app later uses OpenAI, only the provider service needs to change. The frontend and API routes can remain mostly the same.

## 9. Prompt History Module

Prompt History stores every successful AI generation.

## 9.1 Stored Data

Each prompt history item contains:

- User ID
- Prompt
- Response
- Category
- Estimated tokens used
- Favorite status
- Created date

## 9.2 Search and Filter

Users can search history by prompt or response content. They can also filter by category.

Categories:

- Blog
- Email
- Code explainer
- Custom

## 9.3 History Actions

Users can:

- Favorite a history item
- Copy the original prompt
- Copy the AI response
- Delete a history item

This improves reusability because users do not lose past generations.

## 10. Saved Documents Module

Saved Documents turns AI responses into reusable content assets.

## 10.1 Document Organization

Each document has a folder field. This allows content to be grouped by category or workflow.

Example folders:

- Blog
- Email
- Custom
- Ideas
- Work

## 10.2 Document Actions

Users can:

- Search documents
- Filter by folder
- Rename documents
- Change folders
- Edit content
- Duplicate documents
- Mark documents as favorite
- Delete documents
- Export documents

## 10.3 Why This Feature Matters

This feature makes the project stronger than a simple AI prompt app. Users can manage generated content like a mini content management system.

## 11. Markdown Editor

The Markdown Editor allows generated content to be edited and previewed.

## 11.1 Markdown Features

Supported features:

- Headings
- Bold and italic text
- Ordered lists
- Unordered lists
- Tables
- Links
- Images
- Code blocks
- Syntax highlighting

## 11.2 Implementation

The editor uses:

- A textarea for writing Markdown
- React Markdown for rendering preview
- remark-gfm for GitHub-flavored Markdown
- rehype-highlight for code syntax highlighting

The editor has two modes:

- Write
- Preview

## 12. Export System

The application supports exporting content in three formats.

## 12.1 Markdown Export

Markdown export downloads the raw Markdown content as a `.md` file.

Use case:

- Publishing to blogs
- Saving documentation
- Using content in GitHub README files

## 12.2 Plain Text Export

Plain text export downloads a `.txt` file.

Use case:

- Sharing simple content
- Copying into email clients
- Saving notes

## 12.3 PDF Export

PDF export creates a basic text PDF from the generated content.

Important detail:

The project avoids vulnerable PDF dependencies. Instead, it includes a lightweight client-side PDF generation function for text content.

Benefit:

- Smaller dependency surface
- Better security
- No vulnerable PDF package required

## 13. Database Design

## 13.1 User Model

File:

```text
models/User.ts
```

Schema fields:

```text
name: string
email: string
password: string
createdAt: Date
updatedAt: Date
```

Design decisions:

- Email is unique.
- Email is stored in lowercase.
- Password is excluded from normal queries using `select: false`.
- Timestamps are automatically created.

## 13.2 Prompt Model

File:

```text
models/Prompt.ts
```

Schema fields:

```text
userId: ObjectId
prompt: string
response: string
category: blog | email | explain | custom
tokensUsed: number
favorite: boolean
createdAt: Date
updatedAt: Date
```

Design decisions:

- `userId` links each prompt to a user.
- `category` is indexed for filtering.
- `favorite` allows quick bookmarking.
- `tokensUsed` stores estimated usage information.

## 13.3 Document Model

File:

```text
models/Document.ts
```

Schema fields:

```text
userId: ObjectId
title: string
content: string
folder: string
favorite: boolean
createdAt: Date
updatedAt: Date
```

Design decisions:

- Documents belong to individual users.
- Folder organization is simple and flexible.
- Favorite status helps users mark important documents.
- Updated timestamp helps sort recent work.

## 14. API Route Details

## 14.1 Authentication APIs

### POST `/api/auth/signup`

Creates a new user account.

Request body:

```json
{
  "name": "User Name",
  "email": "user@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "user": {
    "id": "user_id",
    "name": "User Name",
    "email": "user@example.com"
  }
}
```

### POST `/api/auth/login`

Logs in an existing user.

Request body:

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### POST `/api/auth/logout`

Clears the auth cookie.

### GET `/api/auth/me`

Returns the currently authenticated user.

## 14.2 AI APIs

### POST `/api/ai/blog`

Generates a blog article.

### POST `/api/ai/email`

Generates a professional email.

### POST `/api/ai/explain`

Explains a code snippet.

### POST `/api/ai/custom`

Handles any custom prompt.

All AI routes:

- Require authentication.
- Validate input.
- Call the AI provider.
- Save prompt history.
- Return generated response.

## 14.3 History APIs

### GET `/api/history`

Returns prompt history for the logged-in user.

Supports:

- Search
- Category filter

### PATCH `/api/history/:id`

Updates favorite status.

### DELETE `/api/history/:id`

Deletes one history item.

## 14.4 Document APIs

### GET `/api/documents`

Returns saved documents for the logged-in user.

Supports:

- Search
- Folder filter

### POST `/api/documents`

Creates a new saved document.

### PATCH `/api/documents/:id`

Updates document fields.

### DELETE `/api/documents/:id`

Deletes one document.

## 15. Project Folder Structure

```text
app/
  api/
    ai/
    auth/
    documents/
    history/
  (auth)/
    login/
    signup/
  (app)/
    dashboard/
    writer/
    history/
    documents/
    profile/
    settings/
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

## 15.1 Folder Responsibilities

### `app`

Contains routes, layouts, pages, and API handlers.

### `components`

Contains reusable UI components and feature-specific client components.

### `lib`

Contains shared backend utilities:

- Database connection
- Authentication helpers
- API response helpers
- Validation schemas
- Utility functions

### `models`

Contains Mongoose schemas.

### `services`

Contains external service logic, especially AI provider integration.

### `hooks`

Contains reusable React hooks.

### `types`

Contains shared TypeScript types.

## 16. Security Implementation

Security was considered throughout the project.

## 16.1 Password Security

Passwords are hashed using bcrypt before storage. The application never stores plain text passwords.

## 16.2 Cookie Security

JWT tokens are stored in HTTP-only cookies. This reduces the risk of client-side JavaScript stealing the token.

Cookie settings include:

- `httpOnly`
- `sameSite: lax`
- `secure` in production
- `maxAge`
- `path`

## 16.3 Route Protection

Middleware checks whether a user has an auth token before allowing access to dashboard routes.

## 16.4 Server-Side User Checks

API routes do not trust the frontend. Protected APIs call server-side auth helpers to verify the current user.

## 16.5 Input Validation

Zod validates incoming request bodies. This helps prevent invalid or unexpected data from reaching the database.

## 16.6 Environment Variables

Sensitive values are kept in `.env.local`, which is ignored by Git.

Sensitive values:

- MongoDB URI
- JWT secret
- Gemini API key

## 17. Error Handling

The project includes centralized API error handling.

File:

```text
lib/api.ts
```

Error handling covers:

- Validation errors
- Unauthorized access
- Server errors
- AI provider errors
- Database errors

Frontend error handling uses toast notifications to show user-friendly messages.

## 18. UI and UX Design

The interface is designed as a modern SaaS dashboard.

Design characteristics:

- Clean dashboard layout
- Sidebar navigation
- Compact cards
- Responsive spacing
- Dark/light theme
- Consistent buttons and inputs
- Toast feedback
- Empty states
- Loading states

The UI avoids looking like a static landing page. The first authenticated experience is the actual product dashboard.

## 19. Responsive Design

The application supports desktop and mobile layouts.

Responsive features:

- Mobile sidebar drawer
- Flexible grid layouts
- Responsive dashboard cards
- Form layouts that adapt to screen width
- Scrollable content areas for long Markdown output

## 20. Environment Setup

Create `.env.local` from `.env.example`.

```env
MONGODB_URI=mongodb://127.0.0.1:27017/ai-content-generator
JWT_SECRET=replace-with-a-long-random-secret
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-1.5-flash
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 21. Local Installation Steps

Install dependencies:

```bash
npm install
```

Start MongoDB:

```bash
mongod --dbpath data/db --bind_ip 127.0.0.1 --port 27017
```

Start development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Build:

```bash
npm run build
```

## 22. Deployment Notes

## 22.1 Vercel Deployment

This project can be deployed on Vercel.

Required Vercel environment variables:

- `MONGODB_URI`
- `JWT_SECRET`
- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `NEXT_PUBLIC_APP_URL`

## 22.2 Database Deployment

For production, MongoDB Atlas is recommended instead of local MongoDB.

Example:

```text
mongodb+srv://username:password@cluster.mongodb.net/ai-content-generator
```

## 22.3 AI Key Security

The Gemini API key should only be used on the server side. It should not be exposed with a `NEXT_PUBLIC_` prefix.

## 23. Testing and Verification

The application was verified using:

```bash
npm run build
```

Build verification confirms:

- TypeScript compiles successfully.
- Next.js routes are valid.
- Pages build correctly.
- API routes compile.
- Middleware compiles.

Additional manual testing checklist:

- Signup with valid user details
- Login with registered account
- Logout
- Protected route redirect
- Generate blog content
- Generate email content
- Generate code explanation
- Generate custom response
- Save AI response as document
- Search prompt history
- Delete prompt history item
- Edit saved document
- Export document
- Toggle dark/light mode
- Test mobile sidebar

## 24. Current Limitations

The project is production-style, but some features can be improved further.

Current limitations:

- Gemini streaming is simulated through normal generation flow.
- Rate limiting is not backed by Redis yet.
- No automated test suite has been added yet.
- PDF export is text-focused and does not preserve all Markdown styling.
- User profile editing is not implemented yet.
- Notification button is UI-only.
- Global search input is UI-only.

These limitations are reasonable for a resume project and can be used as future improvement points.

## 25. Future Improvements

Possible future upgrades:

- Real streaming response using Gemini streaming API
- OpenAI provider implementation
- MongoDB Atlas production deployment
- Vercel deployment
- Redis-backed rate limiting
- User usage quotas
- Team workspaces
- Subscription and billing system
- Rich text editor
- Advanced analytics dashboard
- Profile editing
- Notification system
- Global search implementation
- Unit tests with Vitest
- End-to-end tests with Playwright
- Infinite scrolling for history

## 26. Git Commit History

Current logical commits:

```text
14adce7 chore: scaffold next ai content app
fd52be0 feat: add auth data models and api routes
4a2ab12 feat: build authenticated dashboard shell
10c4060 feat: add ai writer history documents and export
144907a docs: add project report
```

Recommended final GitHub structure can include 8-10 commits by splitting future updates into:

- documentation improvements
- deployment configuration
- UI polish
- test setup
- README updates
- provider improvements

## 27. Resume Summary

Project title:

```text
AI-Powered Content Generator
```

Short resume description:

```text
Built a full-stack AI content generation SaaS using Next.js, TypeScript, MongoDB, JWT authentication, and Gemini API. Implemented authenticated dashboards, AI writing workflows, prompt history, saved documents, Markdown editing, and export functionality.
```

Resume bullet points:

- Developed a full-stack AI writing platform using Next.js 15, React, TypeScript, Tailwind CSS, MongoDB, and Mongoose.
- Implemented secure authentication with JWT, HTTP-only cookies, bcrypt password hashing, protected routes, and server-side session verification.
- Integrated Gemini API through a modular AI provider layer designed to support future OpenAI replacement.
- Built multiple AI workflows including blog generation, email generation, code explanation, and custom prompting.
- Created persistent prompt history with search, category filtering, favorites, copy actions, and delete functionality.
- Built saved document management with folders, rename, edit, duplicate, favorite, delete, Markdown preview, and export support.
- Designed a responsive SaaS dashboard with sidebar navigation, top navbar, dark/light mode, toast notifications, and reusable UI components.
- Used Zod validation, clean folder structure, TypeScript types, and centralized API error handling to improve reliability and maintainability.

## 28. Learning Outcomes

This project helped demonstrate and practice:

- Building full-stack apps with Next.js App Router
- Creating secure authentication flows
- Designing MongoDB schemas with Mongoose
- Working with AI APIs
- Structuring reusable React components
- Handling protected routes and sessions
- Validating inputs with Zod
- Building dashboard-style interfaces
- Managing generated content and user data
- Preparing a project for GitHub and resume presentation

## 29. Conclusion

The AI-Powered Content Generator is a complete full-stack project that combines modern web development, AI integration, authentication, database persistence, Markdown editing, export functionality, and dashboard UI design.

It goes beyond a simple AI prompt demo by adding user accounts, prompt history, saved documents, document organization, and export workflows. This makes it a strong resume project because it demonstrates practical engineering skills across frontend, backend, database, authentication, and AI integration.
