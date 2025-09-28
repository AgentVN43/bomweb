import React from 'react';

const MobileLayout = ({ children }) => {
  // You can customize this layout for mobile devices
  // For example, add a mobile header, navigation, or bottom bar
  return (
    <div className="mobile-layout">
      {/* Mobile Header */}
      <header className="mobile-header">
        <h1>Mobile App</h1>
      </header>
      {/* Main Content */}
      <main className="mobile-content">
        {children}
      </main>
      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav">
        {/* Add navigation items here */}
      </nav>
    </div>
  );
};

export default MobileLayout;
