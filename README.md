# Todo List Application

A full-stack todo list application with separate backend and frontend components.

## Project Structure

```
demoex/
├── backend/               # Spring Boot Java Backend
│   ├── src/               # Java source code
│   ├── pom.xml            # Maven configuration
│   ├── mvnw               # Maven wrapper script
│   └── target/            # Build output
├── frontend/              # React Frontend
│   ├── src/               # React components and logic
│   ├── public/            # Static assets
│   ├── package.json       # Node.js dependencies
│   └── node_modules/      # Installed packages
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## Backend Setup

The backend is a Spring Boot application built with Maven.

### Prerequisites
- Java 11+
- Maven 3.6+

### Running the Backend

```bash
cd backend
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

## Frontend Setup

The frontend is a React application.

### Prerequisites
- Node.js 14+
- npm 6+

### Installing Dependencies

```bash
cd frontend
npm install
```

### Running the Frontend

```bash
cd frontend
npm start
```

The app will open at `http://localhost:3000`

### Building for Production

```bash
cd frontend
npm run build
```

## Features

- Create, read, update, and delete todos
- Mark todos as complete/incomplete
- Persistent data storage

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/{id}` - Update a todo
- `DELETE /api/todos/{id}` - Delete a todo

## Git Workflow

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd demoex
   ```

2. Install dependencies for both frontend and backend

3. Run both services in separate terminals

## Technology Stack

### Backend
- Spring Boot
- Java
- Maven
- MySQL/H2 Database

### Frontend
- React
- JavaScript
- CSS

## Contributing

When making changes:
1. Create a feature branch
2. Make your changes
3. Commit with descriptive messages
4. Push to the repository
5. Create a pull request

## License

MIT License
