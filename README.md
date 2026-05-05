# News Management System

A complete React-based CRUD application for managing news articles with modern UI and persistent storage.

## 🚀 Features

- **Create News Articles**: Add new articles with title, description, category, author, date, and image
- **Read/View Articles**: Browse all articles in a responsive grid layout
- **Update Articles**: Edit existing articles with  forms
- **Delete Articles**: Remove articles with forms
- **Search Functionality**: Filter articles by title or description
- **Persistent Storage**: Data saved to localStorage for persistence across sessions
- **Responsive Design**: Mobile-friendly layout using Tailwind CSS
- **Modern UI**: Clean, professional interface with hover effects and shadows

## 🛠️ Technologies Used

- **React 18** - Component-based UI framework
- **Vite** - Fast build tool and development server
- **Tailwind CSS v4** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **React Context API** - Global state management
- **Local Storage** - Client-side data persistence

## 📁 Project Structure

```
src/
├── assets/
│   ├── Context/
│   │   └── NewsContext.jsx    # Global state management
│   ├── Pages/
│   │   ├── Home.jsx           # Homepage with article list
│   │   ├── Details.jsx        # Individual article view
│   │   ├── Edit.jsx           # Edit article form
│   │   └── Create.jsx         # Create new article form
│   └── Utils/
│       └── Localstorage.js    # Data persistence utilities
├── Components/
│   ├── NewsForm.jsx           # Reusable form component
│   ├── NewsItem.jsx           # Article card component
│   └── NewsList.jsx           # Article grid layout
├── App.jsx                    # Main app with routing
├── main.jsx                   # App entry point
└── index.css                  # Global styles with Tailwind
```

## 🏃‍♂️ Getting Started

### Prerequisites
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-crud-assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

## 📱 Usage

1. **Homepage**: View all news articles in a grid
2. **Search**: Use the search bar to filter articles
3. **Create**: Click "Create News" to add new articles
4. **View Details**: Click "View" on any article card
5. **Edit**: Click "Edit" to modify existing articles
6. **Delete**: Click "Delete" with confirmation prompt

## 🎨 UI/UX Features

- Responsive grid layout (3 columns on desktop, stacked on mobile)
- Hover effects on interactive elements
- Form validation and controlled inputs
- Loading states and user feedback
- Clean typography with proper spacing
- Professional color scheme

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

- ESLint configuration for code consistency
- Component-based architecture
- Separation of concerns (Context, Utils, Components)
- Reusable form components

## 📋 Requirements Compliance

✅ **CRUD Operations**: Create, Read, Update, Delete fully implemented
✅ **State Management**: React Context API for global state
✅ **Data Persistence**: localStorage integration
✅ **Routing**: React Router for navigation
✅ **UI Framework**: Tailwind CSS for styling
✅ **Responsive Design**: Mobile-first approach
✅ **Form Handling**: Controlled components with validation
✅ **Search Functionality**: Real-time filtering
✅ **Modern React**: Hooks, functional components, latest patterns

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational purposes.