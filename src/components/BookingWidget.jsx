import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, ChevronRight, User } from 'lucide-react';
import './BookingWidget.css';

const dates = [
  { day: 'Wed', date: '12', active: false },
  { day: 'Thu', date: '13', active: true },
  { day: 'Fri', date: '14', active: false },
  { day: 'Sat', date: '15', active: false },
];

export default function BookingWidget() {
  const [selectedDate, setSelectedDate] = useState(dates[1]);

  return (
    <motion.div 
      className="booking-widget glass"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.5 }}
    >
      <div className="widget-header">
        <h3 className="widget-title">Reserve a Court</h3>
        <p className="widget-subtitle">Premium Concierge</p>
      </div>

      <div className="widget-body">
        
        {/* Date Selector */}
        <div className="selector-group">
          <div className="selector-label"><Calendar size={16} /> Date</div>
          <div className="date-carousel">
            {dates.map((d) => (
              <button 
                key={d.date} 
                className={`date-btn ${selectedDate.date === d.date ? 'active' : ''}`}
                onClick={() => setSelectedDate(d)}
              >
                {selectedDate.date === d.date && (
                  <motion.div 
                    layoutId="active-date" 
                    className="active-bg" 
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="d-day">{d.day}</span>
                <span className="d-date">{d.date}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Time Selector */}
        <div className="selector-group">
          <div className="selector-label"><Clock size={16} /> Time</div>
          <select className="lux-select">
            <option>18:00 - 19:30 (Prime)</option>
            <option>19:30 - 21:00 (Prime)</option>
            <option>21:00 - 22:30</option>
          </select>
        </div>

        {/* Location & Players */}
        <div className="split-group">
          <div className="selector-group">
            <div className="selector-label"><MapPin size={16} /> Club</div>
            <select className="lux-select">
              <option>Downtown Arc</option>
              <option>Marina Bay</option>
            </select>
          </div>
          <div className="selector-group">
            <div className="selector-label"><User size={16} /> Match</div>
            <select className="lux-select">
              <option>Doubles (4)</option>
              <option>Singles (2)</option>
            </select>
          </div>
        </div>

      </div>

      <button className="confirm-btn">
        <span>Proceed to Payment</span>
        <ChevronRight size={18} />
      </button>

    </motion.div>
  );
}
