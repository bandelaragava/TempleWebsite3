import React from 'react';
import { Clock, Sun, Moon, Star, Calendar, Users } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import './Timings.css';

const Timings = () => {
  const { siteContent } = useSite();
  const darshan = siteContent.darshan;
  
  const morningStart = darshan.morningDarshan?.split(' - ')[0] || '6:00 AM';
  const morningEnd = darshan.morningDarshan?.split(' - ')[1] || '12:00 PM';
  const eveningStart = darshan.eveningDarshan?.split(' - ')[0] || '4:30 PM';
  const eveningEnd = darshan.eveningDarshan?.split(' - ')[1] || '9:00 PM';

  const schedule = [
    { time: '5:00 AM', event: 'Suprabhata Seva', type: 'Morning Ritual' },
    { time: morningStart, event: 'First Darshan (Nitya Pooja)', type: 'General Darshan' },
    { time: darshan.morningAarti || '7:30 AM', event: 'Rudra Abhishekam', type: 'Special Seva' },
    { time: morningEnd, event: 'Madhyahna Aarti', type: 'Mid-day Ritual' },
    { time: '1:00 PM', event: 'Temple Closure (Afternoon)', type: 'Break' },
    { time: eveningStart, event: 'Temple Re-opening', type: 'General Darshan' },
    { time: darshan.eveningAarti || '7:00 PM', event: 'Evening Aarti (Sandhya)', type: 'Evening Ritual' },
    { time: eveningEnd, event: 'Shanti Pooja & Closure', type: 'Night Ritual' }
  ];
  return (
    <div className="timings-page section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h1 className="gold-text">Temple <span className="white-text">Timings</span></h1>
          <p>Plan your visit according to the sacred schedule of Mahadev</p>
        </div>

        <div className="timings-grid">
          <div className="schedule-card glass-morphism">
            <h3><Clock size={20} /> Daily Schedule</h3>
            <div className="schedule-list">
              {schedule.map((item, i) => (
                <div key={i} className="schedule-item">
                  <div className="s-time">{item.time}</div>
                  <div className="s-info">
                    <span className="s-event">{item.event}</span>
                    <span className="s-type">{item.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="right-panel">
            <div className="status-card glass-morphism">
              <div className="status-header">
                <span className="status-indicator open"></span>
                <h3>TEMPLE IS OPEN</h3>
              </div>
              <p>Current Time: {new Date().toLocaleTimeString()}</p>
              <div className="crowd-status">
                <Users size={20} />
                <span>Estimated Waiting Time: <strong>15 - 20 Mins</strong></span>
              </div>
            </div>

            <div className="darshan-types mt-30">
              <h3>Darshan Types</h3>
              <div className="type-grid">
                <div className="type-item glass-morphism">
                  <Sun className="type-icon" />
                  <h4>General Darshan</h4>
                  <p>Free for all devotees. Follow the queue.</p>
                </div>
                <div className="type-item glass-morphism">
                  <Star className="type-icon gold" />
                  <h4>VIP Darshan</h4>
                  <p>Quick access for elderly and sponsors.</p>
                </div>
                <div className="type-item glass-morphism">
                  <Moon className="type-icon blue" />
                  <h4>Night Darshan</h4>
                  <p>Special atmosphere during evening aarti.</p>
                </div>
                <div className="type-item glass-morphism">
                  <Calendar className="type-icon" />
                  <h4>Festival Darshan</h4>
                  <p>Extended hours during Shivaratri.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timings;
