Campus Event Registration SystemFull Stack Development – MT2 Practical Examination project built with React.js (Vite), Node.js, Express.js, MongoDB, and Mongoose.Author: Aviral DwivediRoll Number: YOUR_ROLL_NUMBERFeatures1. Event ManagementAdd a new campus event (Workshop, Seminar, Hackathon, Competition)View all available eventsSearch events by titleDelete an existing event (also cleans up linked registrations)2. Student RegistrationRegister a student for an existing eventView all registered students along with their selected event detailsValidations:All fields are mandatorySelected event must existPrevents duplicate registration for the same student and event3. DashboardDisplays total number of eventsDisplays total number of registrationsTech StackFrontend: React.js (Vite), Functional Components, React Hooks, Fetch APIBackend: Node.js, Express.jsDatabase: MongoDB, Mongoose (timestamps: true enabled on both schemas)Project Structurefsd3-mt2/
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
REST API EndpointsEventsMethodEndpointDescriptionPOST/api/eventsAdd a new eventGET/api/eventsGet all events (supports ?search=title)DELETE/api/events/:idDelete an eventRegistrationsMethodEndpointDescriptionPOST/api/registrationsRegister a student for an eventGET/api/registrationsGet all registrations with event detailsEnvironment VariablesDo not commit .env files to GitHub. Use the provided .env.example templates.backend/.envPORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/CampusEventDB?retryWrites=true&w=majority
frontend/.envVITE_API_BASE_URL=http://localhost:5000/api
Local Setup & Execution1. Clone the repositorygit clone https://github.com/<your-username>/fsd3-mt2.git
cd fsd3-mt2
2. Start the Backendcd backend
npm install
# Create .env based on .env.example and add your MongoDB URI
npm run dev
The backend runs at http://localhost:5000.3. Start the FrontendOpen a new terminal:cd frontend
npm install
# Create .env based on .env.example
npm run dev
The frontend runs at http://localhost:5173.Deployment (Render)Backend (Web Service): Set root directory to backend, build command npm install, start command node server.js, and add MONGO_URI and PORT in environment variables.Frontend (Static Site): Set root directory to frontend, build command npm run build, publish directory dist, and add VITE_API_BASE_URL pointing to your deployed backend URL (ending in /api).