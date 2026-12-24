import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import Registrations from './pages/Registrations';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'events':
        return <Events />;
      case 'registrations':
        return <Registrations />;
      default:
        return <Dashboard setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="app-container">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">{renderPage()}</main>
      <footer className="footer">
        <p>Aviral Dwivedi | Roll No: 2500320100353</p>
      </footer>
    </div>
  );
}

export default App;