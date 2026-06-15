import React, { createContext, useState } from 'react';
import { MASTER_ANALYTICS } from '../data/hotelData';

export const HotelContext = createContext();

export function HotelProvider({ children }) {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedRoomId, setSelectedRoomId] = useState('rm-std');
  
  // High-Fidelity Active Global Reservations Array
  const [reservations, setReservations] = useState([
    {
      id: 'RES-8832',
      roomName: 'The Royal Haven Presidential Sanctuary',
      checkIn: '2026-07-12',
      checkOut: '2026-07-15',
      guests: 2,
      totalCost: 5550,
      status: 'Confirmed'
    }
  ]);

  // Authenticated Corporate Guest Profile Simulator
  const [guestDossier, setGuestDossier] = useState({
    name: 'Ambassador Alexander Stirling',
    email: 'stirling@diplomatic.org',
    tier: 'Royal Sovereign Tier',
    loyaltyPoints: 12450,
    preferences: ['High-Floor Placement', 'Hypoallergenic Down Feather Pillows', 'Pre-chilled Dom Pérignon']
  });

  const [analytics, setAnalytics] = useState(MASTER_ANALYTICS);

  // Intent Booking Pipeline Execution Block
  const commitReservation = (bookingPayload) => {
    const trackingId = `RES-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReservation = {
      id: trackingId,
      ...bookingPayload,
      status: 'Confirmed'
    };

    setReservations(prev => [newReservation, ...prev]);
    
    // Auto-update live analytical telemetry matrices for the admin screen
    setAnalytics(prev => ({
      ...prev,
      liveRevenue: prev.liveRevenue + bookingPayload.totalCost,
      pendingArrivals: prev.pendingArrivals + 1
    }));

    setGuestDossier(prev => ({
      ...prev,
      loyaltyPoints: prev.loyaltyPoints + Math.floor(bookingPayload.totalCost * 0.1)
    }));

    return trackingId;
  };

  return (
    <HotelContext.Provider value={{
      activeTab, setActiveTab,
      selectedRoomId, setSelectedRoomId,
      reservations, commitReservation,
      guestDossier, setGuestDossier,
      analytics
    }}>
      {children}
    </HotelContext.Provider>
  );
}