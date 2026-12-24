import React from 'react';

function Navbar({ activePage, setActivePage }) {
  const links = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'events', label: 'Manage Events' },
    { id: 'registrations', label: 'Registrations' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand">Campus Event Registration</div>
      <div className="nav-links">
        {links.map((link) => (
          <button
            key={link.id}
            className={`nav-btn ${activePage === link.id ? 'active' : ''}`}
            onClick={() => setActivePage(link.id)}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;