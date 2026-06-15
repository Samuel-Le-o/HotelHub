import React, { useContext, useState } from 'react';
import { HotelContext } from '../context/HotelContext';
import { ROOM_INVENTORY, DINING_EXPERIENCES, HOTEL_TESTIMONIALS } from '../data/hotelData';
import { Star, ShieldCheck, CheckCircle2, DollarSign, Award, Users, TrendingUp, Layers } from 'lucide-react';

/* ==========================================
   1. LANDING HOME VIEW
   ========================================== */
export function HomeView() {
  const { setActiveTab } = useContext(HotelContext);
  return (
    <div className="space-y-20 animate-fadeIn text-left">
      
      {/* Editorial Hero Container */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-royal-navy via-royal-navy-light to-royal-navy p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 min-h-[550px]">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-royal-gold/40 rounded-full text-[9px] font-bold uppercase tracking-widest text-royal-gold">
            <Award size={10} /> Member of Preferred Global Sanctuaries
          </div>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white leading-tight font-black">
            Experience Comfort, <br />Luxury & <span className="text-royal-gold italic font-medium">Exceptional Hospitality</span>
          </h2>
          <p className="text-sm text-white/70 max-w-lg leading-relaxed">
            Step through our monumental gateway into a private world engineered around sensory tranquility, tailored residential layout curation, and direct-access logistics infrastructure.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button onClick={() => setActiveTab('booking')} className="px-8 py-3.5 bg-royal-gold text-royal-navy text-xs font-bold uppercase tracking-widest rounded-xs hover:bg-white hover:text-royal-navy transition-all duration-300 shadow-lg font-sans font-black cursor-pointer">
              Book Your Stay
            </button>
            <button onClick={() => setActiveTab('rooms')} className="px-8 py-3.5 border border-white/40 text-white text-xs font-bold uppercase tracking-widest rounded-xs hover:bg-white/10 transition-all duration-300 cursor-pointer">
              Explore Rooms
            </button>
          </div>
        </div>
        <div className="flex-1 w-full aspect-video lg:aspect-square max-w-[460px] relative">
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80" 
            alt="Royal Haven Grand Lobby Entrance" 
            className="w-full h-full object-cover rounded-xl shadow-2xl border border-royal-gold/30"
          />
        </div>
      </div>

      {/* Corporate Amenity Matrix Highlights */}
      <div className="space-y-8 text-center">
        <h3 className="font-serif text-2xl md:text-3xl font-black uppercase tracking-wide text-royal-navy">Institutional Assets & Facilities</h3>
        <p className="text-xs text-royal-muted max-w-md mx-auto -mt-4">Flawless, scalable configurations structured to service premium lifestyles seamlessly.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Olympic Wellness Center', 'Michelin Star Dining Enclaves', 'Diplomatic Security Parameters', 'Helipad Access Terminals'].map((amenity, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-royal-gold/10 luxury-card-shadow text-center">
              <span className="text-royal-gold font-serif text-lg block mb-1">0{i+1}</span>
              <h5 className="text-xs font-bold uppercase tracking-wider text-royal-navy">{amenity}</h5>
            </div>
          ))}
        </div>
      </div>

      {/* Elite Feedback Track */}
      <div className="bg-royal-navy text-white rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        <div className="lg:col-span-1 space-y-2">
          <h3 className="font-serif text-2xl font-black tracking-wide text-royal-gold uppercase">Verified Verified Sovereign Reports</h3>
          <p className="text-xs text-white/60">Continuous assessment data collected via digital encrypted room tablets.</p>
        </div>
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {HOTEL_TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-royal-navy-light p-6 rounded-xl border border-white/10 space-y-3">
              <div className="flex text-royal-gold gap-0.5">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
              </div>
              <p className="text-xs italic text-white/80 leading-relaxed">"{t.review}"</p>
              <div className="pt-2 border-t border-white/5 text-[10px]">
                <div className="font-bold text-royal-gold">{t.guest}</div>
                <div className="text-white/40 font-mono mt-0.5">{t.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   2. ROOMS & SANCTUARIES VIEW
   ========================================== */
export function RoomsView() {
  const { setSelectedRoomId, setActiveTab } = useContext(HotelContext);

  return (
    <div className="space-y-12 animate-fadeIn text-left">
      <div className="border-b border-royal-gold/20 pb-4">
        <h2 className="font-serif text-3xl font-black text-royal-navy uppercase tracking-wide">Residential Suite Tier System</h2>
        <p className="text-xs text-royal-muted mt-1">Every module is equipped with smart spatial climate infrastructure and curated structural finishes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {ROOM_INVENTORY.map(room => (
          <div key={room.id} className="bg-white rounded-2xl overflow-hidden border border-royal-gold/10 flex flex-col justify-between luxury-card-shadow group">
            <div className="relative aspect-video overflow-hidden bg-neutral-100">
              <img src={room.img} alt={room.name} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700" />
              <div className="absolute top-3 right-3 bg-royal-navy/90 text-royal-gold font-mono text-[11px] font-bold px-3 py-1 rounded-sm border border-royal-gold/30">
                ${room.price} / Night
              </div>
            </div>
            
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[9px] uppercase tracking-widest font-black text-royal-gold block">{room.category}</span>
                <h4 className="font-serif text-base font-bold text-royal-navy leading-snug">{room.name}</h4>
                <p className="text-xs text-royal-muted leading-relaxed">{room.desc}</p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {room.amenities.slice(0, 4).map((amenity, i) => (
                    <span key={i} className="text-[9px] bg-royal-beige text-royal-navy px-2 py-1 rounded-xs font-medium border border-royal-gold/5">{amenity}</span>
                  ))}
                </div>

                <button 
                  onClick={() => {
                    setSelectedRoomId(room.id);
                    setActiveTab('booking');
                  }}
                  className="w-full py-3 bg-royal-navy text-white text-[10px] font-bold uppercase tracking-widest rounded-xs hover:bg-royal-gold hover:text-royal-navy transition-all duration-300 font-sans cursor-pointer"
                >
                  Initiate Lock Reservation
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================
   3. ADVANCED RESERVATION MATRIX VIEW
   ========================================== */
export function BookingView() {
  const { commitReservation, selectedRoomId } = useContext(HotelContext);
  
  const targetRoom = ROOM_INVENTORY.find(r => r.id === selectedRoomId) || ROOM_INVENTORY[0];
  
  const [checkIn, setCheckIn] = useState('2026-06-20');
  const [checkOut, setCheckOut] = useState('2026-06-23');
  const [guests, setGuests] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  const [gateway, setGateway] = useState('Stripe Core');
  const [allocatedId, setAllocatedId] = useState(null);

  const calculateDays = () => {
    const diffTime = Math.abs(new Date(checkOut) - new Date(checkIn));
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
  };

  const netTotal = targetRoom.price * calculateDays();

  const executeFormSubmit = (e) => {
    e.preventDefault();
    const transId = commitReservation({
      roomName: targetRoom.name,
      checkIn,
      checkOut,
      guests,
      totalCost: netTotal
    });
    setAllocatedId(transId);
  };

  if (allocatedId) {
    return (
      <div className="max-w-md mx-auto text-center p-8 bg-white border border-royal-gold rounded-2xl luxury-card-shadow space-y-6 animate-fadeIn">
        <div className="w-12 h-12 bg-emerald-50 border border-emerald-300 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 size={24} />
        </div>
        <div className="space-y-1">
          <h3 className="font-serif text-xl font-bold text-royal-navy">Sanctuary Allocation Secured</h3>
          <p className="text-xs text-royal-muted">Encrypted operational receipt pushed via standard global secure gateways.</p>
        </div>
        <div className="p-4 bg-royal-beige rounded-xl font-mono text-xs space-y-2 text-left">
          <div><span className="text-royal-muted">Fulfillment String:</span> <span className="font-bold text-royal-navy">{allocatedId}</span></div>
          <div><span className="text-royal-muted">Assigned Asset:</span> <span className="font-bold text-royal-navy">{targetRoom.name}</span></div>
          <div><span className="text-royal-muted">Total Gross Authorized:</span> <span className="font-bold text-royal-gold-dark">${netTotal}</span></div>
        </div>
        <p className="text-[10px] text-royal-muted leading-normal">Our private luxury vehicle coordinators will extract flight confirmation matrices linked to your authenticated guest profile profile parameters automatically.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn text-left">
      
      {/* Booking Form Layout */}
      <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-royal-gold/20 luxury-card-shadow space-y-6">
        <div>
          <h2 className="font-serif text-xl font-bold text-royal-navy uppercase tracking-wider">Secure Access Protocol</h2>
          <p className="text-xs text-royal-muted mt-0.5">Real-time calendar syncing across central inventory distribution networks.</p>
        </div>

        <form onSubmit={executeFormSubmit} className="space-y-5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-bold uppercase text-royal-muted tracking-widest text-[9px]">Check-In Vector</label>
              <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} className="p-3 border border-royal-gold/10 rounded-xs bg-royal-cream font-mono font-bold text-royal-navy" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-bold uppercase text-royal-muted tracking-widest text-[9px]">Check-Out Vector</label>
              <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} className="p-3 border border-royal-gold/10 rounded-xs bg-royal-cream font-mono font-bold text-royal-navy" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-bold uppercase text-royal-muted tracking-widest text-[9px]">Occupancy Limit Count</label>
              <select value={guests} onChange={e => setGuests(Number(e.target.value))} className="p-3 border border-royal-gold/10 rounded-xs bg-royal-cream font-bold">
                <option value={1}>1 Guest Elite</option>
                <option value={2}>2 Guests Executive</option>
                <option value={3}>3 Guests Suite Capacity</option>
                <option value={4}>4 Guests Max Limit</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-bold uppercase text-royal-muted tracking-widest text-[9px]">Selected Architectural Layer</label>
              <input type="text" readOnly value={targetRoom.name} className="p-3 border border-royal-gold/20 rounded-xs bg-royal-beige font-serif font-bold text-royal-navy" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-bold uppercase text-royal-muted tracking-widest text-[9px]">Custom Luxury / Diplomatic Spatial Requirements</label>
            <textarea rows="3" value={specialRequests} onChange={e => setSpecialRequests(e.target.value)} placeholder="Specify dietary regimens, custom bar configurations, specialized logistics extraction profiles, or specific high-security setups..." className="p-3 border border-royal-gold/10 rounded-xs bg-royal-cream text-xs focus:outline-none focus:border-royal-gold" />
          </div>

          {/* Secure Integrated Payment Layer Sub-Component */}
          <div className="pt-4 border-t border-royal-beige space-y-4">
            <div>
              <h4 className="font-serif text-sm font-bold text-royal-navy uppercase tracking-wide">Direct Settlement Routing</h4>
              <p className="text-[10px] text-royal-muted">Select an end-to-end payment gateway to run the verification process.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['Stripe Core', 'Paystack Mesh', 'Mobile Money API', 'Visa/Amex'].map(m => (
                <button
                  key={m} type="button" onClick={() => setGateway(m)}
                  className={`p-2.5 rounded-xs border text-[9px] font-bold tracking-wider text-center uppercase transition-all cursor-pointer ${gateway === m ? 'bg-royal-navy border-royal-gold text-royal-gold' : 'bg-white border-royal-gold/10 text-royal-muted'}`}
                >
                  {m}
                </button>
              ))}
            </div>
            <div className="luxury-glass p-4 rounded-xl border border-royal-gold/30 space-y-3">
              <div className="flex flex-col gap-1">
                <label className="text-[8px] font-bold text-royal-navy uppercase font-mono">Vault Card Identifier String</label>
                <input type="text" placeholder="•••• •••• •••• ••••" className="p-2.5 bg-white border border-royal-gold/10 rounded-xs font-mono text-xs focus:outline-none" />
              </div>
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-royal-navy text-royal-gold text-xs font-bold uppercase tracking-widest rounded-xs hover:bg-royal-gold hover:text-royal-navy transition-all duration-300 font-sans shadow-lg cursor-pointer">
            Authorize Encrypted Vault Settlement & Lock Allocation
          </button>
        </form>
      </div>

      {/* Pricing Matrix Breakdown Panel */}
      <div className="bg-royal-navy text-white rounded-3xl p-6 border border-royal-gold/30 h-fit space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h3 className="font-serif text-lg font-bold text-royal-gold uppercase tracking-wide">Reservation Summary</h3>
          <p className="text-[10px] text-white/40 font-mono mt-0.5">Real-time room tariff calculation parameters.</p>
        </div>

        <div className="space-y-3 text-xs border-b border-white/10 pb-4">
          <div className="flex justify-between"><span className="text-white/60">Base Night Rate:</span><span className="font-mono font-bold">${targetRoom.price}</span></div>
          <div className="flex justify-between"><span className="text-white/60">Calculated Stay Duration:</span><span className="font-mono font-bold">{calculateDays()} Nights</span></div>
          <div className="flex justify-between"><span className="text-white/60">Sovereign Service Premium:</span><span className="font-mono text-emerald-400 font-bold">INCLUDED</span></div>
        </div>

        <div className="flex justify-between items-baseline font-serif">
          <span className="text-sm uppercase text-royal-gold">Gross authorized:</span>
          <span className="text-2xl font-black text-white">${netTotal}</span>
        </div>

        <div className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/5 text-[9px] uppercase tracking-wider text-white/60">
          <ShieldCheck size={14} className="text-royal-gold shrink-0" /> End-to-end tokenized execution verified
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   4. CULINARY LOUNGES VIEW
   ========================================== */
export function DiningView() {
  return (
    <div className="space-y-12 animate-fadeIn text-left">
      <div className="border-b border-royal-gold/20 pb-4">
        <h2 className="font-serif text-3xl font-black text-royal-navy uppercase tracking-wide">The Culinary Estate</h2>
        <p className="text-xs text-royal-muted mt-1">Our kitchens use hyper-local supply links to design menus for international statespeople.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {DINING_EXPERIENCES.map((dining, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden border border-royal-gold/10 luxury-card-shadow flex flex-col justify-between group">
            <div className="w-full aspect-video overflow-hidden bg-neutral-100">
              <img src={dining.img} alt={dining.name} className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500" />
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[9px] font-mono font-bold text-royal-gold uppercase tracking-wider">
                  <span>{dining.type}</span>
                  <span className="text-royal-navy">{dining.hours}</span>
                </div>
                <h4 className="font-serif text-base font-bold text-royal-navy">{dining.name}</h4>
                <p className="text-xs text-royal-muted leading-relaxed">{dining.desc}</p>
              </div>
              <button onClick={() => alert('Direct priority table ping dispatched to Maître d\'')} className="text-[10px] font-bold uppercase tracking-widest text-royal-navy hover:text-royal-gold flex items-center gap-1 cursor-pointer">
                Reserve Priority Seating Track →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================
   5. GUEST PORTFOLIO DOSSIER VIEW
   ========================================== */
export function GuestPortalView() {
  const { guestDossier, reservations } = useContext(HotelContext);

  return (
    <div className="space-y-8 animate-fadeIn text-left">
      {/* Profile Overview Card */}
      <div className="bg-gradient-to-r from-royal-navy to-royal-navy-light rounded-3xl p-6 md:p-8 border border-royal-gold/30 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div className="space-y-1">
          <span className="text-[9px] font-mono font-bold uppercase text-royal-gold tracking-widest border border-royal-gold/30 px-2.5 py-0.5 bg-white/5 rounded-full inline-block">Secure Identity Token Validated</span>
          <h2 className="font-serif text-2xl font-black">{guestDossier.name}</h2>
          <p className="text-xs text-white/50 font-mono">{guestDossier.email} • {guestDossier.tier}</p>
        </div>
        <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-center sm:text-right shrink-0">
          <span className="text-[9px] text-white/40 uppercase font-bold tracking-wider block">Sovereign Point Assets</span>
          <span className="font-serif text-2xl font-black text-royal-gold block mt-0.5">{guestDossier.loyaltyPoints} Metrics</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Ledger Allocations */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-royal-gold/10 luxury-card-shadow space-y-4">
          <h3 className="font-serif text-xs font-bold text-royal-navy uppercase tracking-widest border-b border-royal-beige pb-2">Active Strategic Placements</h3>
          <div className="space-y-3">
            {reservations.map(res => (
              <div key={res.id} className="p-4 bg-royal-cream border border-royal-gold/10 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center gap-3 font-sans">
                <div className="text-xs space-y-0.5">
                  <span className="text-[9px] font-mono text-royal-gold font-bold block uppercase">{res.id}</span>
                  <h5 className="font-serif font-bold text-royal-navy text-sm leading-snug">{res.roomName}</h5>
                  <p className="text-royal-muted text-[11px] font-mono">Stay: {res.checkIn} to {res.checkOut} • {res.guests} Adults</p>
                </div>
                <div className="text-left sm:text-right shrink-0 self-start sm:self-auto space-y-1">
                  <span className="px-3 py-0.5 bg-emerald-50 text-emerald-700 text-[9px] font-mono font-bold rounded-full border border-emerald-200 block w-fit sm:ml-auto">
                    {res.status}
                  </span>
                  <span className="text-xs font-serif font-black text-royal-navy block">${res.totalCost} Authorized</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Saved Dermal / Personal Configurations Block */}
        <div className="bg-white rounded-2xl p-6 border border-royal-gold/10 luxury-card-shadow space-y-4">
          <h3 className="font-serif text-xs font-bold text-royal-navy uppercase tracking-widest border-b border-royal-beige pb-2">Preference Vectors</h3>
          <div className="space-y-2.5 text-[11px]">
            {guestDossier.preferences.map((pref, i) => (
              <div key={i} className="p-2.5 bg-royal-beige text-royal-navy rounded-xs border-l-2 border-royal-gold font-medium">
                {pref}
              </div>
            ))}
          </div>
          <p className="text-[9px] text-royal-muted leading-relaxed">Preferences map automatically onto housekeeping workflows across all properties in our inventory network.</p>
        </div>

      </div>
    </div>
  );
}

/* ==========================================
   6. COMMAND HEADQUARTERS ADMIN DASHBOARD 
   ========================================== */
export function AdminDashboardView() {
  const { analytics } = useContext(HotelContext);

  return (
    <div className="space-y-8 animate-fadeIn text-left">
      <div className="border-b border-royal-gold/20 pb-4">
        <h2 className="font-serif text-3xl font-black text-royal-navy uppercase tracking-wide">Command Operations Terminal</h2>
        <p className="text-xs text-royal-muted mt-0.5">Real-time overview of occupancy rates, revenue metrics, and data tracking.</p>
      </div>

      {/* Telemetry Micro Panel Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Live Estate Occupancy Matrix', data: analytics.occupancyRate, delta: 'Optimal Capacity Cap' },
          { title: 'Gross Operational Clearing Revenue', data: `$${analytics.liveRevenue.toLocaleString()}`, delta: 'Authorized Settlement Pool' },
          { title: 'Pending Border Check-Ins', data: analytics.pendingArrivals, delta: 'VIP Escorts Active' },
          { title: 'High-Velocity Asset Demand', data: analytics.popularCategory, delta: '82% Margin Ratio' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-xl border border-royal-gold/10 luxury-card-shadow space-y-1.5">
            <span className="text-[9px] font-bold text-royal-muted uppercase tracking-wider block leading-tight">{stat.title}</span>
            <div className="font-serif text-lg md:text-xl font-black text-royal-navy">{stat.data}</div>
            <span className="text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-sm block w-fit">{stat.delta}</span>
          </div>
        ))}
      </div>

      {/* Chart Simulation Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-royal-gold/10 luxury-card-shadow space-y-4">
          <h4 className="font-serif text-xs font-bold text-royal-navy uppercase tracking-widest border-b border-royal-beige pb-2">Quarterly Revenue Pipeline Growth Tracking</h4>
          <div className="h-44 bg-royal-cream rounded-xl border border-royal-gold/10 flex items-end justify-between px-6 pt-8 pb-2">
            {analytics.revenueTimeline.map((item, idx) => {
              const maxScale = 200000;
              const barHeightPct = (item.gross / maxScale) * 100;
              return (
                <div key={idx} className="flex flex-col items-center gap-2 flex-1 group">
                  <span className="text-[9px] font-mono font-bold text-royal-gold opacity-0 group-hover:opacity-100 transition-opacity">${item.gross.toLocaleString()}</span>
                  <div style={{ height: `${barHeightPct}%` }} className="w-12 bg-gradient-to-t from-royal-navy to-royal-gold rounded-t-xs hover:opacity-90 transition-all" />
                  <span className="text-[10px] font-bold text-royal-navy font-serif uppercase mt-1">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Infrastructure Automated Health Monitoring Module */}
        <div className="bg-white rounded-2xl p-6 border border-royal-gold/10 luxury-card-shadow flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h4 className="font-serif text-xs font-bold text-royal-navy uppercase tracking-widest border-b border-royal-beige pb-2">System Integrations Status</h4>
            <div className="space-y-2 text-[11px]">
              <div className="flex justify-between p-2 bg-royal-cream border border-royal-gold/10 rounded-md font-mono"><span>Amadeus GDS API Sync</span><span className="text-emerald-600 font-bold">ONLINE</span></div>
              <div className="flex justify-between p-2 bg-royal-cream border border-royal-gold/10 rounded-md font-mono"><span>Room Tablet Mesh Route</span><span className="text-emerald-600 font-bold">ONLINE</span></div>
              <div className="flex justify-between p-2 bg-royal-cream border border-royal-gold/10 rounded-md font-mono"><span>Biometric Border Sync</span><span className="text-emerald-600 font-bold">ONLINE</span></div>
            </div>
          </div>
          <div className="p-3 bg-royal-navy text-white rounded-xl border border-royal-gold/40 text-[10px] space-y-1">
            <span className="font-bold text-royal-gold uppercase tracking-wider block">Central Security System Rule</span>
            <p className="text-white/60 leading-normal">System verification loops running every 6 hours across localized property clusters automatically.</p>
          </div>
        </div>
      </div>
    </div>
  );
}