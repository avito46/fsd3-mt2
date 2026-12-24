# Campus Event Registration System

Full Stack Development – MT2 Practical Examination project (`fsd3-mt2`). A web-based system for managing campus events and registering students using React.js (Vite), Node.js, Express.js, MongoDB, and Mongoose.

## Features

1. **Event Management**
   - Add a new event (Title, Description, Category, Venue, Event Date, Max Participants)
   - View all available events
   - Delete an existing event
   - Search events by title

2. **Student Registration**
   - Register a student for an existing event
   - View all registered students along with their selected event details
   - **Validations:**
     - All fields are mandatory
     - Selected event must exist
     - Prevents duplicate registration for the same student and event

3. **Dashboard**
   - Displays total number of events
   - Displays total number of registrations

## Deployment

- **Backend API URL:** [https://fsd3-mt2-exvl.onrender.com/api](https://fsd3-mt2-exvl.onrender.com/api)
- **Backend Base URL:** [https://fsd3-mt2-exvl.onrender.com/](https://fsd3-mt2-exvl.onrender.com/)
- **Frontend URL:** [http://localhost:5173/](http://localhost:5173/) *(update with your Render Static Site URL once deployed)*  

## Tech Stack

- **Frontend:** React.js (Vite), Functional Components, React Hooks, Fetch API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose (`timestamps: true` enabled on both schemas)

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── EventForm.jsx
│   │   │   ├── EventList.jsx
│   │   │   └── RegistrationForm.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Events.jsx
│   │   │   └── Registrations.jsx
│   │   ├── services/
│   │   │   ├── event.service.js
│   │   │   └── registration.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Event.js
│   │   └── Registration.js
│   ├── controllers/
│   │   ├── event.controller.js
│   │   └── registration.controller.js
│   ├── routes/
│   │   ├── event.routes.js
│   │   └── registration.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── README.md