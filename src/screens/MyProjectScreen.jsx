import React, { useState } from 'react';
import {
  ChevronLeft,
  MapPin,
  Check,
  Calendar,
  Images,
  MessageCircle,
  X,
} from 'lucide-react';

const TIMELINE = [
  { label: 'Consultation Completed', status: 'done' },
  { label: 'Estimate Approved', status: 'done' },
  { label: 'In Progress', status: 'active' },
  { label: 'Final Walkthrough', status: 'pending' },
];

export function MyProjectScreen({ onBack, onMessageTeam }) {
  const [showUpdatesModal, setShowUpdatesModal] = useState(false);

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      {/* Navy Header */}
      <div className="app-topbar">
        <button type="button" className="icon-btn" aria-label="Back" onClick={onBack}>
          <ChevronLeft size={22} strokeWidth={2.3} />
        </button>
        <div className="app-topbar-title">My Project</div>
        <div style={{ width: 34 }} />
      </div>

      {/* Scrollable Content */}
      <div className="app-scroll" style={{ padding: '12px 16px 18px', background: '#FFFFFF' }}>
        {/* Project Banner Photo */}
        <div
          style={{
            borderRadius: 14,
            overflow: 'hidden',
            height: 122,
            marginBottom: 12,
            boxShadow: '0 4px 12px rgba(26, 36, 48, 0.08)',
          }}
        >
          <img
            src="/images/kitchen-renovation.jpg"
            alt="Kitchen Renovation in Baton Rouge, LA"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Title & Location */}
        <h2
          style={{
            margin: 0,
            fontSize: 19,
            fontWeight: 800,
            color: '#1A2430',
            textAlign: 'left',
          }}
        >
          Kitchen Renovation
        </h2>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            marginTop: 3,
            color: '#64707D',
            fontSize: 12.5,
            fontWeight: 500,
          }}
        >
          <MapPin size={13} color="#64707D" />
          <span>Baton Rouge, LA</span>
        </div>

        {/* Progress Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginTop: 12,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              flex: 1,
              height: 8,
              borderRadius: 999,
              background: '#EAECEF',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: '65%',
                height: '100%',
                borderRadius: 999,
                background: '#E8852E',
              }}
            />
          </div>
          <span style={{ fontSize: 16, fontWeight: 800, color: '#1A2430' }}>65%</span>
        </div>

        {/* Vertical Milestone Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, marginBottom: 14 }}>
          {TIMELINE.map((item, idx) => {
            const isLast = idx === TIMELINE.length - 1;
            return (
              <div key={item.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    width: 22,
                  }}
                >
                  {item.status === 'done' && (
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: '#2E9E5B',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </div>
                  )}
                  {item.status === 'active' && (
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: '#E8852E',
                      }}
                    />
                  )}
                  {item.status === 'pending' && (
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: '#D5D9DF',
                      }}
                    />
                  )}
                  {!isLast && (
                    <div
                      style={{
                        width: 2,
                        height: 15,
                        background: item.status === 'done' ? '#B9E2C8' : '#E5E8EC',
                      }}
                    />
                  )}
                </div>
                <span
                  style={{
                    fontSize: 13.5,
                    fontWeight: item.status === 'active' ? 700 : 500,
                    color: item.status === 'pending' ? '#7D8794' : '#1A2430',
                    paddingTop: 1,
                  }}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Next Milestone Highlight Card */}
        <div
          style={{
            background: '#FDF3E7',
            borderRadius: 12,
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 11,
            marginBottom: 14,
            border: '1px solid rgba(232,133,46,0.18)',
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              background: 'rgba(232,133,46,0.14)',
              color: '#E8852E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Calendar size={18} strokeWidth={2.2} />
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 11.5, color: '#64707D', fontWeight: 600 }}>Next Milestone</div>
            <div style={{ fontSize: 14, color: '#1A2430', fontWeight: 800 }}>
              Cabinet Installation
            </div>
          </div>
        </div>

        {/* Recent Update */}
        <div style={{ marginBottom: 14 }}>
          <h3
            style={{
              margin: '0 0 8px',
              fontSize: 14.5,
              fontWeight: 800,
              color: '#1A2430',
              textAlign: 'left',
            }}
          >
            Recent Update
          </h3>
          <div
            onClick={() => setShowUpdatesModal(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setShowUpdatesModal(true);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: 8,
              borderRadius: 12,
              border: '1px solid #E5E8EC',
              background: '#FFFFFF',
              cursor: 'pointer',
            }}
          >
            <img
              src="/images/kitchen-renovation.jpg"
              alt="Recent kitchen update"
              style={{
                width: 96,
                height: 54,
                borderRadius: 8,
                objectFit: 'cover',
                flexShrink: 0,
              }}
            />
            <div style={{ textAlign: 'left' }}>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: '#1A2430',
                  lineHeight: 1.3,
                }}
              >
                Our team took progress photos today!
              </div>
              <div style={{ fontSize: 11, color: '#8D97A3', marginTop: 3 }}>2 hours ago</div>
            </div>
          </div>
        </div>

        {/* Bottom Action Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button
            type="button"
            onClick={() => setShowUpdatesModal(true)}
            style={{
              border: 'none',
              borderRadius: 12,
              background: '#1E2D3E',
              color: '#FFFFFF',
              fontSize: 13,
              fontWeight: 700,
              padding: '11px 10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
          >
            <Images size={16} />
            <span>View Updates</span>
          </button>

          <button
            type="button"
            onClick={onMessageTeam}
            style={{
              border: '1.5px solid #1E2D3E',
              borderRadius: 12,
              background: '#FFFFFF',
              color: '#1E2D3E',
              fontSize: 13,
              fontWeight: 700,
              padding: '11px 10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
          >
            <MessageCircle size={16} />
            <span>Message Team</span>
          </button>
        </div>
      </div>

      {/* Progress Updates Sheet */}
      {showUpdatesModal && (
        <div className="sheet-backdrop" onClick={() => setShowUpdatesModal(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <strong style={{ fontSize: 16, color: '#1A2430' }}>Site Progress Updates</strong>
              <button
                type="button"
                onClick={() => setShowUpdatesModal(false)}
                style={{
                  border: 'none',
                  background: '#F4F5F7',
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
            </div>
            <img
              src="/images/kitchen-renovation.jpg"
              alt="Kitchen framing and finish progress"
              style={{
                width: '100%',
                height: 165,
                objectFit: 'cover',
                borderRadius: 12,
                marginBottom: 10,
              }}
            />
            <div style={{ fontSize: 13, fontWeight: 700, color: '#1A2430' }}>
              Today — Drywall & Island Rough-in Complete
            </div>
            <p style={{ fontSize: 12.5, color: '#64707D', margin: '4px 0 12px', lineHeight: 1.45 }}>
              Electrical rough-in, plumbing lines, and drywall finishing passed Baton Rouge parish
              inspection. Custom shaker cabinets arrive Thursday morning.
            </p>
            <div
              style={{
                background: '#F4F5F7',
                borderRadius: 10,
                padding: 10,
                fontSize: 12,
                color: '#1A2430',
              }}
            >
              <strong>Lead Supervisor:</strong> Greg Varnado • License #41926
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
