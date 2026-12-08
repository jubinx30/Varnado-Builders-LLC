import React from 'react';
import { Wifi } from 'lucide-react';

export function PhoneFrame({ children, interactive = false }) {
  return (
    <div className={`phone-frame ${interactive ? 'interactive-phone' : ''}`}>
      <div className="phone-screen">
        {/* iOS Status Bar */}
        <div className="status-bar">
          <span>9:41</span>
          <div className="dynamic-island" />
          <div className="status-icons">
            {/* Signal bars */}
            <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
              <rect x="0.5" y="7" width="2.5" height="3.5" rx="0.8" fill="white" />
              <rect x="4.2" y="5" width="2.5" height="5.5" rx="0.8" fill="white" />
              <rect x="7.9" y="2.8" width="2.5" height="7.7" rx="0.8" fill="white" />
              <rect x="11.6" y="0.5" width="2.5" height="10" rx="0.8" fill="white" />
            </svg>
            <Wifi size={13} strokeWidth={2.5} />
            {/* Battery */}
            <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
              <rect
                x="0.75"
                y="0.75"
                width="17.5"
                height="9.5"
                rx="2.4"
                stroke="white"
                strokeOpacity="0.65"
                strokeWidth="1.2"
              />
              <rect x="2.2" y="2.2" width="14.5" height="6.6" rx="1.2" fill="white" />
              <path
                d="M19.5 3.6V7.4C20.2 7.1 20.6 6.4 20.6 5.5C20.6 4.6 20.2 3.9 19.5 3.6Z"
                fill="white"
                fillOpacity="0.65"
              />
            </svg>
          </div>
        </div>

        <div className="app-viewport">{children}</div>

        <div className="home-indicator-wrap">
          <div className="home-indicator" />
        </div>
      </div>
    </div>
  );
}
