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
  ChevronRight,
  Calculator,
  Award,
  Clock,
} from 'lucide-react';
import { VarnadoLogo } from '../components/VarnadoLogo';

const ESTIMATE_RANGES = {
  'Kitchen Remodel': {
    Small: { range: '$18k – $30k', timeline: '3–4 weeks' },
    Medium: { range: '$32k – $55k', timeline: '5–7 weeks' },
    Large: { range: '$58k – $95k+', timeline: '8–12 weeks' },
  },
  'Bathroom Remodel': {
    Small: { range: '$9k – $16k', timeline: '2–3 weeks' },
    Medium: { range: '$17k – $28k', timeline: '3–5 weeks' },
    Large: { range: '$30k – $48k+', timeline: '5–7 weeks' },
  },
  Roofing: {
    Small: { range: '$7k – $11k', timeline: '2–3 days' },
    Medium: { range: '$12k – $19k', timeline: '3–4 days' },
    Large: { range: '$20k – $32k+', timeline: '4–6 days' },
  },
  Siding: {
    Small: { range: '$8k – $14k', timeline: '4–6 days' },
    Medium: { range: '$15k – $24k', timeline: '1–2 weeks' },
    Large: { range: '$25k – $40k+', timeline: '2–3 weeks' },
  },
  'New Construction': {
    Small: { range: '$140k – $220k', timeline: '4–6 mos' },
    Medium: { range: '$230k – $380k', timeline: '6–9 mos' },
    Large: { range: '$400k+', timeline: '9–14 mos' },
  },
};

const RECENT_PROJECTS = [
  {
    id: 'sherwood',
    title: 'Sherwood Forest Kitchen',
    neighborhood: 'Baton Rouge, LA',
    tag: 'Kitchen Remodel',
    duration: '6 Weeks',
    image: '/images/kitchen-renovation.jpg',
    category: 'Residential',
  },
  {
    id: 'prairieville',
    title: 'Architectural Roof & Siding',
    neighborhood: 'Prairieville, LA',
    tag: 'Roofing',
    duration: '5 Days',
    image: '/images/roofing-siding.jpg',
    category: 'Residential',
  },
  {
    id: 'midcity',
    title: 'Mid City Office Build-Out',
    neighborhood: 'Baton Rouge, LA',
    tag: 'New Construction',
    duration: '14 Weeks',
    image: '/images/commercial-building.jpg',
    category: 'Commercial',
  },
];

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
  const [calcScope, setCalcScope] = useState('Kitchen Remodel');
  const [calcSize, setCalcSize] = useState('Medium');

  const estimatePreview = ESTIMATE_RANGES[calcScope][calcSize];

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      {/* Sticky Top Bar with Logo & Bell */}
      <div
        className="app-topbar"
        style={{
          background: '#1A2838',
          height: 47,
          padding: '0 16px',
        }}
      >
        <div style={{ width: 32 }} />
        <VarnadoLogo compact />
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
              marginTop: 0,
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

          {/* Active Project Snapshot */}
          <div
            onClick={onTrackProject}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onTrackProject();
            }}
            style={{
              marginTop: 18,
              background: '#FDF3E7',
              border: '1px solid rgba(232, 133, 46, 0.25)',
              borderRadius: 14,
              padding: '12px 13px',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: '#E8852E',
                }}
              >
                Active Project • 65%
              </span>
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: '#1E2D3E',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                Track <ChevronRight size={14} />
              </span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#1A2430' }}>
              Kitchen Renovation
            </div>
            <div style={{ fontSize: 12, color: '#64707D', marginTop: 2 }}>
              Next Milestone: <strong>Cabinet Installation</strong>
            </div>
            <div
              style={{
                marginTop: 8,
                height: 6,
                borderRadius: 999,
                background: 'rgba(30, 45, 62, 0.1)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '65%',
                  height: '100%',
                  background: '#E8852E',
                  borderRadius: 999,
                }}
              />
            </div>
          </div>

          {/* Instant Ballpark Estimator */}
          <div
            style={{
              marginTop: 16,
              background: '#F7F8FA',
              border: '1px solid #E5E8EC',
              borderRadius: 16,
              padding: '14px 13px',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Calculator size={16} color="#E8852E" />
                <span style={{ fontSize: 14, fontWeight: 800, color: '#1A2430' }}>
                  Quick Cost Estimator
                </span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#64707D' }}>
                Baton Rouge Avg.
              </span>
            </div>

            {/* Scope Pills */}
            <div
              style={{
                display: 'flex',
                gap: 6,
                overflowX: 'auto',
                paddingBottom: 6,
                scrollbarWidth: 'none',
              }}
            >
              {Object.keys(ESTIMATE_RANGES).map((scope) => {
                const active = calcScope === scope;
                return (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => setCalcScope(scope)}
                    style={{
                      border: active ? '1.5px solid #E8852E' : '1px solid #DCE0E5',
                      background: active ? '#FFFFFF' : 'transparent',
                      color: active ? '#E8852E' : '#4A5568',
                      borderRadius: 999,
                      padding: '5px 10px',
                      fontSize: 11.5,
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                    }}
                  >
                    {scope.replace(' Remodel', '')}
                  </button>
                );
              })}
            </div>

            {/* Size Selector */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 6,
                marginTop: 8,
              }}
            >
              {['Small', 'Medium', 'Large'].map((sz) => {
                const active = calcSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setCalcSize(sz)}
                    style={{
                      border: 'none',
                      borderRadius: 9,
                      padding: '6px 4px',
                      background: active ? '#1E2D3E' : '#EAECEF',
                      color: active ? '#FFFFFF' : '#4A5568',
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>

            {/* Estimate Result */}
            <div
              style={{
                marginTop: 10,
                background: '#FFFFFF',
                borderRadius: 12,
                padding: '10px 12px',
                border: '1px solid #ECEEF1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 800, color: '#1A2430' }}>
                  {estimatePreview.range}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 11,
                    color: '#64707D',
                    marginTop: 2,
                  }}
                >
                  <Clock size={11} />
                  <span>Est. {estimatePreview.timeline}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectService(
                    calcScope === 'New Construction' ? 'Commercial' : 'Residential',
                    calcScope,
                  )
                }
                style={{
                  border: 'none',
                  borderRadius: 999,
                  background: '#E8852E',
                  color: '#FFFFFF',
                  fontSize: 11.5,
                  fontWeight: 700,
                  padding: '8px 12px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                Get Exact Quote
              </button>
            </div>
          </div>

          {/* Recent Local Projects */}
          <div style={{ marginTop: 18 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: 15.5,
                  fontWeight: 800,
                  color: '#1A2430',
                }}
              >
                Recent Local Builds
              </h2>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: '#E8852E' }}>
                Greater Baton Rouge
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                gap: 10,
                overflowX: 'auto',
                paddingBottom: 4,
                scrollbarWidth: 'none',
              }}
            >
              {RECENT_PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => onSelectService(proj.category, proj.tag)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') onSelectService(proj.category, proj.tag);
                  }}
                  style={{
                    minWidth: 196,
                    borderRadius: 14,
                    border: '1px solid #E5E8EC',
                    background: '#FFFFFF',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    textAlign: 'left',
                    flexShrink: 0,
                  }}
                >
                  <div style={{ position: 'relative', height: 92 }}>
                    <img
                      src={proj.image}
                      alt={proj.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 7,
                        left: 7,
                        background: 'rgba(26, 40, 56, 0.86)',
                        color: '#FFFFFF',
                        fontSize: 10,
                        fontWeight: 700,
                        padding: '3px 7px',
                        borderRadius: 999,
                      }}
                    >
                      {proj.duration}
                    </span>
                  </div>
                  <div style={{ padding: '9px 10px' }}>
                    <div style={{ fontSize: 12.5, fontWeight: 800, color: '#1A2430' }}>
                      {proj.title}
                    </div>
                    <div style={{ fontSize: 11, color: '#64707D', marginTop: 2 }}>
                      {proj.neighborhood}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Licensed Trust Bar & Location Pill */}
          <div
            style={{
              marginTop: 14,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 8,
            }}
          >
            <button
              type="button"
              onClick={() => setShowLocationInfo(true)}
              style={{
                border: '1px solid #ECEEF1',
                background: '#F2F3F5',
                borderRadius: 999,
                padding: '9px 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 5,
                color: '#1E2D3E',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <MapPin size={14} strokeWidth={2.2} fill="#1E2D3E" color="#F2F3F5" />
              <span>Baton Rouge, LA</span>
            </button>

            <a
              href="tel:+19856341420"
              style={{
                border: '1px solid rgba(46, 158, 91, 0.25)',
                background: 'rgba(46, 158, 91, 0.08)',
                borderRadius: 999,
                padding: '9px 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 5,
                color: '#1E2D3E',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <Award size={14} color="#2E9E5B" />
              <span>LA Lic #41926</span>
            </a>
          </div>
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
