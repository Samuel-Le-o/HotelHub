import React, { useContext } from 'react';
import { HotelProvider, HotelContext } from './context/HotelContext';
import NavigationShell from './components/NavigationShell';
import { 
  HomeView, 
  RoomsView, 
  BookingView, 
  DiningView, 
  GuestPortalView, 
  AdminDashboardView 
} from './components/PageViews';

function AppContent() {
  const { activeTab } = useContext(HotelContext);

  // Dynamic Routing Handler Mapping Execution Matrix
  const renderCurrentView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView />;
      case 'rooms':
        return <RoomsView />;
      case 'booking':
        return <BookingView />;
      case 'dining':
        return <DiningView />;
      case 'portal':
        return <GuestPortalView />;
      case 'admin':
        return <AdminDashboardView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <NavigationShell>
      {renderCurrentView()}
    </NavigationShell>
  );
}

export default function App() {
  return (
    <HotelProvider>
      <AppContent />
    </HotelProvider>
  );
}