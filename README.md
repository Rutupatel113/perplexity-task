# 💬 Perplexity Chat Application

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.16-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5.0.8-FF6B6B?style=for-the-badge&logo=zustand&logoColor=white)

**A modern, responsive chat application built with React, featuring a clean UI design inspired by Perplexity AI.**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Development](#-development) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [Development](#-development)
- [Architecture](#-architecture)
- [Component Documentation](#-component-documentation)
- [State Management](#-state-management)
- [Customization](#-customization)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)
- [Acknowledgments](#-acknowledgments)

---

## 🎯 Overview

Perplexity Chat Application is a full-featured, client-side chat interface that demonstrates modern React development practices. The application provides a seamless experience for managing multiple chat conversations, with a beautiful dark theme and responsive design that works across all devices.

### Key Highlights

- ✨ **Modern UI/UX**: Sleek dark theme with cyan accents
- 📱 **Fully Responsive**: Mobile-first design optimized for all screen sizes
- 🚀 **Fast Performance**: Built with Vite for lightning-fast development and builds
- 🎨 **Component-Based**: Modular architecture with reusable components
- 🗂️ **Multi-Thread Support**: Manage multiple conversations simultaneously
- 🎭 **Storybook Integration**: Component development and testing environment

---

## ✨ Features

### Core Functionality

#### 💬 Multi-Thread Chat Conversations
- Create unlimited chat threads simultaneously
- Switch between conversations seamlessly
- Automatic thread title generation from first message
- Persistent chat history per session
- Visual indication of active thread

#### 💨 Real-time Messaging
- Instant message display with smooth UI updates
- Loading states during AI response simulation
- Message bubbles with distinct styling for user and AI
- Keyboard shortcuts (Enter to send)

#### 🎛️ Thread Management
- **Create New Threads**: One-click new chat creation
- **Thread Selection**: Click any thread to resume conversation
- **Active Thread Highlighting**: Visual feedback for current thread
- **Auto-Title Generation**: First message becomes thread title
- **Empty State Handling**: Elegant placeholder when no messages exist

### User Experience

#### 📱 Responsive Design
- **Mobile-First Approach**: Optimized for mobile devices
- **Tablet Support**: Enhanced layout for medium screens
- **Desktop Experience**: Full-featured interface for large screens
- **Breakpoint Strategy**:
  - Mobile: < 640px (default)
  - Small: ≥ 640px (`sm:`)
  - Medium: ≥ 768px (`md:`)
  - Large: ≥ 1024px (`lg:`)

#### 🎨 UI/UX Highlights
- **Modern Dark Theme**: 
  - Black background (`bg-black`)
  - Cyan accent colors (`bg-cyan-500`, `bg-cyan-600`)
  - Neutral grays for contrast (`bg-neutral-800`, `bg-neutral-900`)
- **Smooth Animations**: 
  - Sidebar slide transitions
  - Hover effects on interactive elements
  - Loading pulse animations
- **Visual Feedback**:
  - Loading states during message processing
  - Button disabled states
  - Active thread highlighting
  - Empty state messages

#### 🧭 Navigation & Accessibility
- **Sidebar Navigation**: 
  - Home, Search, Collections, Analytics links
  - Collapsible drawer on mobile
  - Static sidebar on desktop
- **Keyboard Support**: 
  - Enter key to send messages
  - Tab navigation support
- **ARIA Labels**: Screen reader friendly
- **Touch-Friendly**: Large tap targets on mobile

---

## 🛠️ Tech Stack

### Frontend Framework
- **React 18.2.0**: Modern React with hooks and functional components
  - React Hooks (`useState`, `useEffect`)
  - Functional component architecture
  - Component composition patterns

### Build Tool & Dev Server
- **Vite 7.1.7**: Next-generation frontend tooling
  - Lightning-fast HMR (Hot Module Replacement)
  - Optimized production builds
  - ES module support
  - Plugin ecosystem

### State Management
- **Zustand 5.0.8**: Lightweight and performant state management
  - Minimal boilerplate
  - Simple API for state updates
  - Automatic re-renders on state changes
  - DevTools support

### Styling
- **Tailwind CSS 4.1.16**: Utility-first CSS framework
  - Vite plugin integration (`@tailwindcss/vite`)
  - Responsive utilities
  - Custom color palette
  - JIT (Just-In-Time) compilation

### Routing (Ready for Expansion)
- **React Router DOM 7.9.5**: Client-side routing
  - Prepared for multi-page navigation
  - Route-based code splitting ready

### Icons
- **Lucide React 0.552.0**: Beautiful, customizable icon library
  - Consistent icon style
  - Tree-shakeable imports
  - Customizable size and color

### Development Tools
- **ESLint 9.36.0**: Code quality and consistency
  - React-specific rules
  - Hook dependency checking
  - Modern JavaScript standards
- **Storybook 8.6.14**: Component development environment
  - Isolated component development
  - Interactive testing
  - Documentation generation

### TypeScript Support
- **@types/react 19.1.16**: Type definitions for React
- **@types/react-dom 19.1.9**: Type definitions for React DOM

---

## 📁 Project Structure

```
perplexity/
├── public/                      # Static assets
│   └── vite.svg                 # Vite logo
│
├── src/                         # Source code
│   ├── Components/              # Reusable UI components
│   │   ├── ChatArea.jsx         # Main chat display area with messages
│   │   ├── ChatInput.jsx        # Message input component with send button
│   │   ├── HeaderBar.jsx        # Top navigation bar with menu toggle
│   │   ├── Message.jsx          # Individual message bubble component
│   │   ├── Message.stories.jsx  # Storybook stories for Message component
│   │   └── Sidebar.jsx          # Sidebar navigation with threads and profile
│   │
│   ├── Pages/                   # Page components
│   │   └── Home.jsx             # Main application page layout
│   │
│   ├── store/                   # State management
│   │   └── chatStore.js         # Zustand store for chat state
│   │
│   ├── test/                    # Test files (prepared for expansion)
│   │
│   ├── assets/                  # Static assets
│   │   └── react.svg            # React logo
│   │
│   ├── App.jsx                  # Root component
│   ├── main.jsx                 # Application entry point
│   ├── index.css                # Global styles and Tailwind imports
│   └── App.css                  # Component-specific styles
│
├── dist/                        # Production build output
│   ├── assets/                  # Bundled assets
│   └── index.html               # Production HTML
│
├── node_modules/                # Dependencies (generated)
│
├── .gitignore                   # Git ignore rules
├── eslint.config.js             # ESLint configuration
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── package-lock.json            # Locked dependency versions
├── README.md                    # Project documentation
└── vite.config.js              # Vite configuration
```

### File Descriptions

#### Core Application Files
- **`main.jsx`**: Application entry point, renders React app to DOM
- **`App.jsx`**: Root component, currently renders Home page
- **`index.html`**: HTML template with React mount point

#### Components
- **`ChatArea.jsx`**: Displays messages and handles empty states
- **`ChatInput.jsx`**: Input field with send button and Enter key support
- **`HeaderBar.jsx`**: Top navigation with mobile menu toggle
- **`Message.jsx`**: Reusable message bubble with user/AI styling
- **`Sidebar.jsx`**: Complete sidebar with navigation, threads, and profile

#### State Management
- **`chatStore.js`**: Zustand store managing:
  - Threads array
  - Current thread ID
  - Messages array
  - Loading state
  - Sidebar open/close state

---

## 🚀 Installation

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.x or higher ([Download](https://nodejs.org/))
- **npm**: Version 9.x or higher (comes with Node.js)
  - Alternatively, you can use **yarn** or **pnpm**

### Step-by-Step Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/perplexity.git
   cd perplexity
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   This will install all required dependencies listed in `package.json`:
   - React and React DOM
   - Vite and plugins
   - Zustand for state management
   - Tailwind CSS
   - Lucide React icons
   - React Router DOM
   - Storybook and related packages
   - ESLint and configuration

3. **Verify installation**
   ```bash
   npm list --depth=0
   ```
   
   You should see all dependencies listed without errors.

### Troubleshooting Installation

**Issue**: `npm install` fails with permission errors
- **Solution**: Use `npm install --legacy-peer-deps` or run with sudo (Linux/Mac)

**Issue**: Node version mismatch
- **Solution**: Use `nvm` (Node Version Manager) to switch to Node 18+
  ```bash
  nvm install 18
  nvm use 18
  ```

**Issue**: Port 5173 already in use
- **Solution**: Vite will automatically try the next available port, or specify a custom port:
  ```bash
  npm run dev -- --port 3000
  ```

---

## 💻 Usage

### Starting the Development Server

```bash
npm run dev
```

This will:
- Start the Vite development server
- Open the application at `http://localhost:5173`
- Enable Hot Module Replacement (HMR) for instant updates

### Building for Production

```bash
npm run build
```

This will:
- Create an optimized production build in the `dist/` directory
- Minify and bundle all assets
- Generate source maps for debugging
- Optimize images and assets

### Previewing Production Build

```bash
npm run preview
```

This serves the production build locally for testing before deployment.

### Running Storybook

```bash
npm run storybook
```

This will:
- Start Storybook development server at `http://localhost:6006`
- Allow you to develop and test components in isolation

### Building Storybook

```bash
npm run build-storybook
```

Creates a static build of Storybook for deployment.

### Linting Code

```bash
npm run lint
```

Runs ESLint to check code quality and style.

---

## 🎮 User Guide

### Creating a New Chat

1. Click the **"New Chat"** button in the sidebar (or use the header menu on mobile)
2. A new thread will be created and selected
3. Type your message in the input field at the bottom
4. Press **Enter** or click the **Send** button (📤 icon)
5. Your message will appear immediately
6. After a brief delay (simulating AI processing), an AI response will appear

### Managing Chat Threads

#### Switching Between Threads
- Click on any thread in the sidebar's "Chat History" section
- The selected thread will be highlighted
- Messages from that thread will load and display

#### Thread Titles
- New threads start with "New Chat" as the title
- When you send the first message, the title automatically updates to a truncated version of that message (max 50 characters)
- Titles are displayed in the sidebar thread list

#### Thread Organization
- Most recent threads appear at the top
- Active thread is highlighted with a darker background
- Hover over threads to see hover effects

### Mobile Navigation

#### Opening the Sidebar
- Tap the hamburger menu icon (☰) in the top-left corner of the header
- Sidebar will slide in from the left

#### Closing the Sidebar
- Tap the X button in the top-right corner of the sidebar
- Tap outside the sidebar (on the overlay)
- Select a thread (sidebar auto-closes after selection)

#### Desktop Navigation
- Sidebar is always visible on desktop (≥1024px width)
- No overlay or close button needed
- Smooth transitions when resizing window

### Keyboard Shortcuts

- **Enter**: Send message (when input is focused)
- **Tab**: Navigate between interactive elements
- **Escape**: Close sidebar on mobile (if implemented)

### Message Features

- **User Messages**: Cyan background, aligned to the right
- **AI Messages**: Dark gray background, aligned to the left
- **Loading State**: "AI is thinking..." indicator appears while waiting for response
- **Message Width**: Responsive max-width (85% on mobile, up to 2xl on desktop)

---

## 🔧 Development

### Development Workflow

1. **Start Development Server**
   ```bash
   npm run dev
   ```

2. **Make Changes**
   - Edit files in `src/`
   - Changes are hot-reloaded automatically
   - Check browser console for any errors

3. **Test Components**
   ```bash
   npm run storybook
   ```
   - Develop components in isolation
   - Test different states and props

4. **Lint Code**
   ```bash
   npm run lint
   ```
   - Fix any linting errors before committing

5. **Build for Testing**
   ```bash
   npm run build
   npm run preview
   ```

### Code Style Guidelines

- **Naming Conventions**: Use `snake_case` for variables and functions (as per project rules)
- **Component Structure**: Functional components with hooks
- **File Organization**: Keep components modular and focused
- **Comments**: Add comments for complex logic
- **Props**: Use descriptive prop names

### Environment Variables

Create a `.env` file in the root directory for environment-specific configuration:

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Perplexity Chat
```

Access in code:
```javascript
const api_url = import.meta.env.VITE_API_URL;
```

---

## 🏗️ Architecture

### Component Architecture

The application follows a component-based architecture:

```
App
└── Home
    ├── Sidebar
    │   ├── Navigation Items
    │   ├── Thread List
    │   └── User Profile
    ├── HeaderBar
    │   └── Menu Toggle
    ├── ChatArea
    │   └── Message (multiple)
    └── ChatInput
        └── Send Button
```

### Data Flow

```
User Action → Component Event Handler → Zustand Store Action → State Update → Component Re-render
```

### State Management Pattern

- **Centralized State**: All application state in `chatStore.js`
- **Actions**: Pure functions that update state
- **Selectors**: Components subscribe to specific state slices
- **Immutability**: State updates create new objects/arrays

---

## 📚 Component Documentation

### ChatArea Component

**Purpose**: Displays messages and handles empty states

**Location**: `src/Components/ChatArea.jsx`

**Props**: None (uses Zustand store directly)

**Features**:
- Empty state with "What do you want to know?" message
- Message list with proper spacing
- Loading indicator during AI response
- Responsive padding and max-width
- Auto-scroll ready (can be enhanced)

**Usage**:
```jsx
<ChatArea />
```

### ChatInput Component

**Purpose**: Input field for sending messages

**Location**: `src/Components/ChatInput.jsx`

**Props**: None (uses Zustand store directly)

**Features**:
- Controlled input with state
- Enter key support
- Send button with loading state
- Disabled state during loading
- Responsive sizing

**State**:
- Local: `input` (string)
- Global: `isLoading` (boolean)

**Usage**:
```jsx
<ChatInput />
```

### Message Component

**Purpose**: Displays individual message bubbles

**Location**: `src/Components/Message.jsx`

**Props**:
- `sender` (string): "user" or "ai"
- `text` (string): Message content

**Features**:
- Conditional styling based on sender
- Responsive max-width
- Rounded corners
- Color-coded backgrounds

**Usage**:
```jsx
<Message sender="user" text="Hello, world!" />
<Message sender="ai" text="Hello! How can I help you?" />
```

### Sidebar Component

**Purpose**: Navigation sidebar with threads and profile

**Location**: `src/Components/Sidebar.jsx`

**Props**: None (uses Zustand store directly)

**Features**:
- Responsive drawer on mobile
- Static sidebar on desktop
- Navigation items
- Thread list with selection
- User profile display
- New chat button

**Usage**:
```jsx
<Sidebar />
```

### HeaderBar Component

**Purpose**: Top navigation bar

**Location**: `src/Components/HeaderBar.jsx`

**Props**: None (uses Zustand store directly)

**Features**:
- Mobile menu toggle
- Responsive layout
- Brand/logo area

**Usage**:
```jsx
<HeaderBar />
```

---

## 🗄️ State Management

### Zustand Store Structure

The application uses Zustand for state management. Here's the store structure:

#### State Properties

```javascript
{
  threads: [],              // Array of thread objects
  currentThreadId: null,    // ID of currently active thread
  messages: [],             // Messages in current thread
  isLoading: false,         // Loading state for AI response
  sidebar_open: false       // Sidebar visibility state
}
```

#### Thread Object Structure

```javascript
{
  id: number,               // Unique thread identifier (timestamp)
  title: string,            // Thread title (max 50 chars)
  messages: Array<Message>  // Array of messages in thread
}
```

#### Message Object Structure

```javascript
{
  sender: "user" | "ai",    // Message sender type
  text: string              // Message content
}
```

### Store Actions

#### `toggle_sidebar()`
Toggles sidebar open/closed state.

```javascript
toggle_sidebar()
```

#### `close_sidebar()`
Closes the sidebar (useful for mobile).

```javascript
close_sidebar()
```

#### `sendMessage(userMessage)`
Sends a user message and simulates AI response.

**Parameters**:
- `userMessage` (string): The message text to send

**Behavior**:
1. Adds user message to current thread
2. Creates new thread if none exists
3. Updates thread title from first message
4. Sets loading state
5. Simulates AI response after 1.5 seconds
6. Adds AI response to messages

```javascript
sendMessage("Hello, how are you?")
```

#### `startThread(title)`
Creates a new chat thread.

**Parameters**:
- `title` (string): Initial thread title (usually "New Chat")

**Behavior**:
1. Creates new thread with timestamp ID
2. Sets as current thread
3. Clears messages array
4. Adds to threads array (prepended)

```javascript
startThread("New Chat")
```

#### `selectThread(threadId)`
Switches to a different thread.

**Parameters**:
- `threadId` (number): ID of thread to select

**Behavior**:
1. Finds thread by ID
2. Sets as current thread
3. Loads thread messages

```javascript
selectThread(1234567890)
```

### Using the Store in Components

```javascript
import { useChatStore } from "../store/chatStore";

const MyComponent = () => {
  // Access state
  const { messages, isLoading } = useChatStore();
  
  // Access actions
  const { sendMessage, toggle_sidebar } = useChatStore();
  
  // Use in component
  return (
    <div>
      {messages.map((msg, i) => (
        <p key={i}>{msg.text}</p>
      ))}
      <button onClick={() => sendMessage("Hello")}>
        Send
      </button>
    </div>
  );
};
```

---

## 🎨 Customization

### Changing User Profile

Edit the user object in `src/Components/Sidebar.jsx`:

```javascript
const user = {
  first_name: "Your",
  last_name: "Name",
  profile_picture: "https://example.com/avatar.jpg", // or null for initials
};
```

### Styling Customization

#### Color Scheme

The application uses a dark theme with cyan accents. To customize:

1. **Update Tailwind Classes**: Modify Tailwind utility classes in components
2. **Custom Colors**: Add custom colors to `tailwind.config.js` (if using custom config)
3. **CSS Variables**: Use CSS variables in `index.css` for theme colors

**Current Color Palette**:
- Background: `bg-black` (main background)
- Accent: `bg-cyan-500`, `bg-cyan-600` (buttons, user messages)
- Surface: `bg-neutral-800`, `bg-neutral-900` (cards, inputs)
- Text: `text-white`, `text-gray-300`, `text-gray-400`

#### Component Styling

Edit Tailwind classes directly in component files:
- `ChatArea.jsx`: Message container styling
- `Message.jsx`: Message bubble colors and sizes
- `Sidebar.jsx`: Sidebar colors and layout
- `ChatInput.jsx`: Input field styling

### Adding Features

#### Backend API Integration

Connect `sendMessage` action in `chatStore.js` to your backend:

```javascript
sendMessage: async (userMessage) => {
  // Add user message
  set((state) => ({ ...state, isLoading: true }));
  
  // Call API
  const response = await fetch('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message: userMessage }),
  });
  const data = await response.json();
  
  // Add AI response
  set((state) => ({
    ...state,
    messages: [...state.messages, { sender: "ai", text: data.response }],
    isLoading: false,
  }));
}
```

#### Authentication

1. Add auth state to Zustand store
2. Create login/logout actions
3. Add protected routes
4. Store tokens securely

#### Local Storage Persistence

Add persistence to Zustand store:

```javascript
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useChatStore = create(
  persist(
    (set) => ({
      // ... store definition
    }),
    {
      name: "chat-storage", // localStorage key
    }
  )
);
```

#### Real-time Updates

Integrate WebSocket or Server-Sent Events:

```javascript
useEffect(() => {
  const ws = new WebSocket('ws://localhost:3000');
  
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    // Update store with real-time message
  };
  
  return () => ws.close();
}, []);
```

---

## 🧪 Testing

### Storybook

The project includes Storybook for component development and testing.

#### Running Storybook

```bash
npm run storybook
```

#### Available Stories

- **Message Component**: Test different message states
  - User messages
  - AI messages
  - Various text lengths

#### Creating New Stories

Add stories in component files or separate `.stories.jsx` files:

```javascript
import Message from './Message';

export default {
  title: 'Components/Message',
  component: Message,
};

export const UserMessage = {
  args: {
    sender: 'user',
    text: 'Hello, this is a user message!',
  },
};

export const AIMessage = {
  args: {
    sender: 'ai',
    text: 'Hello! This is an AI response.',
  },
};
```

### Unit Testing (Future Enhancement)

To add unit testing:

1. Install testing dependencies:
   ```bash
   npm install --save-dev @testing-library/react @testing-library/jest-dom vitest
   ```

2. Create test files:
   ```javascript
   // Message.test.jsx
   import { render, screen } from '@testing-library/react';
   import Message from './Message';
   
   test('renders user message', () => {
     render(<Message sender="user" text="Hello" />);
     expect(screen.getByText('Hello')).toBeInTheDocument();
   });
   ```

---

## 🚀 Deployment

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Deployment Options

#### Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

#### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Deploy via Netlify dashboard or CLI

#### GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

#### Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t perplexity-chat .
docker run -p 80:80 perplexity-chat
```

### Environment Configuration

Set environment variables in your hosting platform:
- `VITE_API_URL`: Backend API URL
- `VITE_APP_NAME`: Application name

---

## 🎯 Future Enhancements

### Planned Features

- [ ] **Backend API Integration**
  - RESTful API endpoints
  - WebSocket support for real-time updates
  - Authentication and authorization

- [ ] **Enhanced Thread Management**
  - Rename threads
  - Delete threads
  - Archive threads
  - Search threads

- [ ] **Message Features**
  - Markdown support
  - Code syntax highlighting
  - File attachments
  - Image support
  - Voice messages

- [ ] **User Features**
  - User authentication
  - Profile management
  - Settings page
  - Theme customization (light/dark toggle)

- [ ] **Search & Discovery**
  - Search messages within threads
  - Search across all threads
  - Filter threads by date/title

- [ ] **Export & Import**
  - Export chat history as JSON
  - Export as Markdown
  - Import chat history

- [ ] **Internationalization**
  - Multi-language support (i18n)
  - RTL language support

- [ ] **Performance Optimizations**
  - Virtual scrolling for long message lists
  - Lazy loading of threads
  - Image optimization

- [ ] **Testing**
  - Unit tests with Vitest
  - Integration tests
  - E2E tests with Playwright

- [ ] **Accessibility**
  - Enhanced keyboard navigation
  - Screen reader improvements
  - Focus management

---

## 🤝 Contributing

Contributions are welcome! This project follows best practices for open-source collaboration.

### How to Contribute

1. **Fork the Repository**
   ```bash
   git clone https://github.com/yourusername/perplexity.git
   cd perplexity
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
   or
   ```bash
   git checkout -b fix/bug-description
   ```

3. **Make Your Changes**
   - Write clean, readable code
   - Follow the project's code style (snake_case)
   - Add comments for complex logic
   - Update documentation as needed

4. **Test Your Changes**
   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

5. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```
   
   Use conventional commit messages:
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation changes
   - `style:` for formatting changes
   - `refactor:` for code refactoring
   - `test:` for test additions
   - `chore:` for maintenance tasks

6. **Push to Your Fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**
   - Provide a clear description of changes
   - Reference any related issues
   - Include screenshots for UI changes

### Code Style Guidelines

- Use `snake_case` for variables and functions
- Use PascalCase for component names
- Use functional components with hooks
- Keep components small and focused
- Add PropTypes or TypeScript types (if migrating)

### Reporting Issues

When reporting issues, please include:
- Description of the problem
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Browser and OS information

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

### MIT License Summary

- ✅ Commercial use
- ✅ Modification
- ✅ Distribution
- ✅ Private use
- ❌ Liability
- ❌ Warranty

---

## 👤 Author

**Rutu Patel**

- 📧 Email: rutu1103patel@gmail.com
- 🌐 GitHub: [@Rutupatel113](https://github.com/yourusername)
- 💼 LinkedIn: [rutu-patel-149438246](https://linkedin.com/in/rutu-patel-149438246)

---

## 🙏 Acknowledgments

- **[React](https://react.dev/)** - The web framework used
- **[Vite](https://vitejs.dev/)** - The build tool and dev server
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Zustand](https://zustand-demo.pmnd.rs/)** - Lightweight state management
- **[Lucide](https://lucide.dev/)** - Beautiful icon library
- **[Storybook](https://storybook.js.org/)** - Component development environment
- **[Perplexity AI](https://www.perplexity.ai/)** - Design inspiration

### Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Zustand Documentation](https://docs.pmnd.rs/zustand)
- [Lucide Icons](https://lucide.dev/icons/)

---

## 📊 Project Statistics

- **Total Components**: 6 React components
- **State Management**: Zustand store with 5+ actions
- **Responsive Breakpoints**: 4 breakpoints (mobile to desktop)
- **Bundle Size**: Optimized with Vite for fast loading
- **Dependencies**: 15+ production dependencies
- **Dev Dependencies**: 10+ development tools
- **Lines of Code**: ~500+ lines (excluding node_modules)


---

<div align="center">

**Built with ❤️ using React and modern web technologies**

⭐ Star this repo if you find it helpful!

[⬆ Back to Top](#-perplexity-chat-application)

</div>