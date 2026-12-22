# InternTrack – Internship Application Tracker

## Project Description
InternTrack is a MERN stack web application that helps students manage and track their internship applications in one place.

## Features
- Add internship applications.
- Edit application details.
- Delete applications.
- Track status: Applied, Interview, Selected and Rejected.
- Search applications by company or role.
- Filter applications by status.
- Store data in MongoDB Atlas.
- Form validation and error handling.

## Technologies Used
- **Frontend:** React.js, JavaScript, CSS, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **ODM:** Mongoose
- **Tools:** VS Code, Git, GitHub

## Application Architecture

```text
React Frontend
      |
      | HTTP Requests
      v
Express.js API
      |
      v
Node.js Server
      |
      v
Mongoose
      |
      v
MongoDB Atlas
```

## Project Structure

```text
InternTrack/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   └── package.json
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/bhagyashreegorave/InternTrack.git
cd InternTrack
```

### 2. Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Start the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL displayed by Vite, usually `http://localhost:5173`.

## Application Workflow

1. The user enters internship details in the React interface.
2. React sends an HTTP request to the Express API.
3. Express processes the request.
4. Mongoose communicates with MongoDB.
5. MongoDB stores or retrieves the application data.
6. React displays the updated information.

## Testing

Major workflows to verify:
- Add an application.
- Edit an application.
- Delete an application.
- Search and filter applications.
- Check form validation.
- Verify database connectivity.
- Check error handling.

## Screenshots and Demo

Screenshots and demonstration links will be added here.

## AI Development Experience – Code0

This section will document 3–5 genuine Code0 activities, including:
- Task performed.
- Prompt given to Code0.
- Suggestions received.
- Independent verification.
- Final outcome.

## Future Improvements
- User authentication.
- Dashboard analytics.
- Application deadline reminders.

## GitHub Repository
https://github.com/bhagyashreegorave/InternTrack

## Application Screenshot

![InternTrack Dashboard](screenshots/InternTrack.png.png)