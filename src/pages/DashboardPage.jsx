// frontend/src/pages/DashboardPage.jsx
import React from 'react';

const dashboardStyles = {
  container: {
    padding: '2rem',
    textAlign: 'center',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    color: '#333',
  },
  welcomeHeader: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  infoText: {
    fontSize: '1.2rem',
    color: '#7f8c8d',
  },
};

function DashboardPage() {
  return (
    <div style={dashboardStyles.container}>
      <h1 style={dashboardStyles.welcomeHeader}>Welcome to your Dashboard!</h1>
      <p style={dashboardStyles.infoText}>This page is only visible to logged-in users.</p>
      {/* We will add more content here later, like order history */}
    </div>
  );
}

export default DashboardPage;