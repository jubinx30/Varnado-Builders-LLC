import React, { useState } from 'react';
import {
  Bell,
  HardHat,
  Hammer,
  MapPin,
  MessageCircle,
  Home,
  Building2,
  X,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { VarnadoLogo } from '../components/VarnadoLogo';

const SERVICES = [
  {
    id: 'renovations',
    title: 'Home\nRenovations',
    image: '/images/hero-home.jpg',
    category: 'Residential',
    projectType: 'Kitchen Remodel',
    icon: Home,
  },
  {
    id: 'roofing',
    title: 'Roofing &\nSiding',
    image: '/images/roofing-siding.jpg',
    category: 'Residential',
    projectType: 'Roofing',
    icon: ShieldCheck,
  },
  {
    id: 'commercial',
    title: 'Commercial\nProjects',
    image: '/images/commercial-building.jpg',
    category: 'Commercial',
    projectType: 'New Construction',
    icon: Building2,
  },
];

export function HomeScreen({
  onRequestEstimate,
  onTrackProject,
  onTalkToUs,
  onSelectService,
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLocationInfo, setShowLocationInfo] = useState(false);

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      {/* Sticky Top Bar with Logo & Bell */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 25,
          background: '#1A2838',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '6px 16px',
          flexShrink: 0,
        }}
      >
        <div style={{ width: 32 }} />
        <VarnadoLogo />
        <button
          type="button"
          className="icon-btn"
          aria-label="Notifications"
          onClick={() => setShowNotifications(true)}
        >
          <Bell size={20} strokeWidth={2} />
          <span
            style={{
              position: 'absolute',
              top: 6,
              right: 6,
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#E8852E',
              border: '1.5px solid #1E2D3E',
            }}
          />
        </button>
      </div>

      <div className="app-scroll" style={{ background: '#FFFFFF', position: 'relative' }}>
        {/* Navy Hero Block */}
        <div
          style={{
            background: 'linear-gradient(180deg, #1A2838 0%, #1E2D3E 100%)',
            position: 'relative',
            paddingBottom: 24,
          }}
        >

        {/* Hero Visual + Headline + CTA */}
        <div
          style={{
            position: 'relative',
            marginTop: 4,
            minHeight: 246,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '14px 18px 20px',
            overflow: 'hidden',
          }}
        >
          {/* Background House Image */}
          <img
            src="/images/hero-home.jpg"
            alt="Modern residential construction in Baton Rouge"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 55%',
            }}
          />
          {/* Gradient overlay for legibility */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(22,34,48,0.82) 0%, rgba(22,34,48,0.38) 45%, rgba(18,28,39,0.78) 100%)',
            }}
          />

          {/* Headline */}
          <div style={{ position: 'relative', zIndex: 2, textAlign: 'left' }}>
            <h1
              style={{
                margin: 0,
                color: '#FFFFFF',
                fontSize: 27,
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                textShadow: '0 2px 10px rgba(0,0,0,0.28)',
              }}
            >
              Build something
              <br />
              <span style={{ color: '#E8852E' }}>great.</span>
            </h1>
          </div>

          {/* Primary Orange Pill CTA */}
          <div style={{ position: 'relative', zIndex: 2, marginTop: 120 }}>
            <button
              type="button"
              onClick={onRequestEstimate}
              style={{
                width: '100%',
                border: 'none',
                borderRadius: 999,
                background: 'linear-gradient(180deg, #EE8E38 0%, #E07B24 100%)',
                color: '#FFFFFF',
                fontSize: 14.5,
                fontWeight: 700,
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                cursor: 'pointer',
                boxShadow: '0 6px 18px rgba(232, 133, 46, 0.38)',
              }}
            >
              <HardHat size={18} strokeWidth={2.2} />
              <span>Request a Free Estimate</span>
            </button>
          </div>
        </div>
      </div>

      {/* White Overlapping Sheet */}
      <div
        style={{
          background: '#FFFFFF',
          borderTopLeftRadius: 22,
          borderTopRightRadius: 22,
          marginTop: -16,
          position: 'relative',
          zIndex: 4,
          padding: '16px 16px 14px',
        }}
      >
        {/* 3 Quick Action Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 10,
          }}
        >
          {[
            { label: 'Start a\nProject', icon: Hammer, onClick: onRequestEstimate },
            { label: 'Track\nProject', icon: MapPin, onClick: onTrackProject },
            { label: 'Talk to Us', icon: MessageCircle, onClick: onTalkToUs },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                style={{
                  border: '1px solid #ECEEF1',
                  background: '#F4F5F7',
                  borderRadius: 14,
                  padding: '12px 6px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  cursor: 'pointer',
                  color: '#1E2D3E',
                  transition: 'transform 0.15s ease, border-color 0.15s ease',
                }}
              >
                <Icon size={20} strokeWidth={2.1} color="#1E2D3E" />
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    lineHeight: 1.2,
                    whiteSpace: 'pre-line',
                    textAlign: 'center',
                  }}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Our Services */}
        <div style={{ marginTop: 18 }}>
          <h2
            style={{
              margin: '0 0 10px',
              fontSize: 15.5,
              fontWeight: 800,
              color: '#1A2430',
              textAlign: 'left',
            }}
          >
            Our Services
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 9,
            }}
          >
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => onSelectService(svc.category, svc.projectType)}
                  style={{
                    position: 'relative',
                    height: 110,
                    borderRadius: 14,
                    overflow: 'hidden',
                    border: 'none',
                    padding: 8,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    color: '#FFFFFF',
                  }}
                >
                  <img
                    src={svc.image}
                    alt={svc.title.replace('\n', ' ')}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(20,30,42,0.52) 0%, rgba(20,30,42,0.78) 100%)',
                    }}
                  />
                  <Icon size={22} strokeWidth={2} style={{ position: 'relative', zIndex: 2 }} />
                  <span
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      fontSize: 11.5,
                      fontWeight: 700,
                      lineHeight: 1.2,
                      whiteSpace: 'pre-line',
                      textAlign: 'center',
                    }}
                  >
                    {svc.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Baton Rouge Location Pill */}
        <button
          type="button"
          onClick={() => setShowLocationInfo(true)}
          style={{
            marginTop: 14,
            width: '100%',
            border: '1px solid #ECEEF1',
            background: '#F2F3F5',
            borderRadius: 999,
            padding: '9px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            color: '#1E2D3E',
            fontSize: 12.5,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <MapPin size={15} strokeWidth={2.2} fill="#1E2D3E" color="#F2F3F5" />
          <span>Baton Rouge, LA</span>
        </button>
      </div>

      {/* Notifications Sheet */}
      {showNotifications && (
        <div className="sheet-backdrop" onClick={() => setShowNotifications(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <strong style={{ fontSize: 16, color: '#1A2430' }}>Notifications</strong>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  padding: 12,
                  borderRadius: 12,
                  background: '#FDF3E7',
                  border: '1px solid rgba(232,133,46,0.25)',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1A2430' }}>
                  Progress Photos Uploaded
                </div>
                <div style={{ fontSize: 12, color: '#64707D', marginTop: 2 }}>
                  Kitchen Renovation: Framing & drywall inspection passed. Next: Cabinet Installation.
                </div>
                <div style={{ fontSize: 11, color: '#E8852E', fontWeight: 600, marginTop: 4 }}>
                  2 hours ago
                </div>
              </div>
              <div
                style={{
                  padding: 12,
                  borderRadius: 12,
                  background: '#F4F5F7',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1A2430' }}>
                  Message from Varnado Builders Team
                </div>
                <div style={{ fontSize: 12, color: '#64707D', marginTop: 2 }}>
                  Confirming your cabinet style selection for Thursday&apos;s site visit.
                </div>
                <div style={{ fontSize: 11, color: '#8D97A3', marginTop: 4 }}>Today, 9:45 AM</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Baton Rouge Office Sheet */}
      {showLocationInfo && (
        <div className="sheet-backdrop" onClick={() => setShowLocationInfo(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
              }}
            >
              <strong style={{ fontSize: 16, color: '#1A2430' }}>Varnado Builders LLC</strong>
              <button
                type="button"
                onClick={() => setShowLocationInfo(false)}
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
            <p style={{ fontSize: 13, color: '#64707D', margin: '0 0 12px', lineHeight: 1.45 }}>
              Licensed General Contractor serving Greater Baton Rouge, Prairieville, Zachary, and
              Denham Springs.
            </p>
            <div
              style={{
                background: '#F4F5F7',
                borderRadius: 12,
                padding: 12,
                fontSize: 12.5,
                color: '#1A2430',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div>
                <strong>Address:</strong> 4626 Sherwood Common, Suite 403, Baton Rouge, LA 70816
              </div>
              <div>
                <strong>LA State License:</strong> #41926
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Phone size={13} color="#E8852E" />
                <strong>(985) 634-1420</strong>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
