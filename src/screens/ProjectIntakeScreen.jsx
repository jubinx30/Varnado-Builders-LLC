import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  DollarSign,
  Calendar,
  ChevronDown,
  UtensilsCrossed,
  Bath,
  Home,
  AlignJustify,
  Building,
  MoreHorizontal,
  CheckCircle2,
  Camera,
} from 'lucide-react';

const PROJECT_TYPES = [
  { id: 'Kitchen Remodel', label: 'Kitchen Remodel', icon: UtensilsCrossed },
  { id: 'Bathroom Remodel', label: 'Bathroom Remodel', icon: Bath },
  { id: 'Roofing', label: 'Roofing', icon: Home },
  { id: 'Siding', label: 'Siding', icon: AlignJustify },
  { id: 'New Construction', label: 'New Construction', icon: Building },
  { id: 'Other', label: 'Other', icon: MoreHorizontal },
];

const BUDGET_RANGES = [
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000 – $250,000',
  '$250,000+',
];

export function ProjectIntakeScreen({
  initialCategory = 'Residential',
  initialProjectType = 'Kitchen Remodel',
  onBack,
  onGoToMyProject,
  onMessageTeam,
}) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [category, setCategory] = useState(initialCategory);
  const [projectType, setProjectType] = useState(initialProjectType);
  const [address, setAddress] = useState('');
  const [budget, setBudget] = useState('');
  const [startDate, setStartDate] = useState('');

  // Step 2
  const [sqft, setSqft] = useState('');
  const [details, setDetails] = useState('');
  const [consultMode, setConsultMode] = useState('On-Site Visit');

  // Step 3
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handleBackClick = () => {
    if (submitted) {
      setSubmitted(false);
      setStep(1);
      return;
    }
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Navy Top Header */}
      <div className="app-topbar">
        <button type="button" className="icon-btn" aria-label="Back" onClick={handleBackClick}>
          <ArrowLeft size={20} strokeWidth={2.2} />
        </button>
        <div className="app-topbar-title">Tell us about your project</div>
        <div style={{ width: 34 }} />
      </div>

      {/* Scrollable Form Body */}
      <div className="app-scroll" style={{ padding: '14px 16px 20px', background: '#FFFFFF' }}>
        {submitted ? (
          <div
            style={{
              textAlign: 'center',
              padding: '28px 12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'rgba(46, 158, 91, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#2E9E5B',
              }}
            >
              <CheckCircle2 size={36} strokeWidth={2.2} />
            </div>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: '#1A2430' }}>
              Estimate Request Received!
            </h2>
            <p style={{ margin: 0, fontSize: 13.5, color: '#64707D', lineHeight: 1.5 }}>
              Thank you{fullName ? `, ${fullName}` : ''}! Our Baton Rouge estimating team is
              reviewing your <strong>{projectType}</strong> ({category}) request and will reach out
              within 1 business day.
            </p>
            <div
              style={{
                width: '100%',
                background: '#F4F5F7',
                borderRadius: 14,
                padding: 12,
                textAlign: 'left',
                fontSize: 12.5,
                color: '#1A2430',
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
                marginTop: 4,
              }}
            >
              <div>
                <strong>Category:</strong> {category}
              </div>
              <div>
                <strong>Scope:</strong> {projectType}
              </div>
              <div>
                <strong>Address:</strong> {address || 'Baton Rouge, LA'}
              </div>
              <div>
                <strong>Budget:</strong> {budget || 'To be discussed'}
              </div>
              <div>
                <strong>Consultation:</strong> {consultMode}
              </div>
            </div>
            <button
              type="button"
              onClick={onGoToMyProject}
              style={{
                width: '100%',
                marginTop: 8,
                border: 'none',
                borderRadius: 999,
                background: '#E8852E',
                color: '#FFFFFF',
                fontSize: 14.5,
                fontWeight: 700,
                padding: '12px 16px',
                cursor: 'pointer',
              }}
            >
              Track Active Project
            </button>
            <button
              type="button"
              onClick={onMessageTeam}
              style={{
                width: '100%',
                border: '1.5px solid #1E2D3E',
                borderRadius: 999,
                background: '#FFFFFF',
                color: '#1E2D3E',
                fontSize: 14,
                fontWeight: 700,
                padding: '11px 16px',
                cursor: 'pointer',
              }}
            >
              Message Varnado Team
            </button>
          </div>
        ) : (
          <>
            {/* Stepper 1 - 2 - 3 */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '68%',
                }}
              >
                {[1, 2, 3].map((num, idx) => {
                  const isActive = step === num;
                  const isDone = step > num;
                  return (
                    <React.Fragment key={num}>
                      <button
                        type="button"
                        onClick={() => setStep(num)}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          border: 'none',
                          background: isActive || isDone ? '#E8852E' : '#E2E5E9',
                          color: isActive || isDone ? '#FFFFFF' : '#64707D',
                          fontSize: 13,
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          flexShrink: 0,
                        }}
                      >
                        {isDone ? <Check size={14} strokeWidth={3} /> : num}
                      </button>
                      {idx < 2 && (
                        <div
                          style={{
                            flex: 1,
                            height: 2,
                            background: step > num ? '#E8852E' : '#E2E5E9',
                          }}
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#1A2430',
                  marginTop: 5,
                }}
              >
                {step} of 3
              </span>
            </div>

            {step === 1 && (
              <>
                <h2
                  style={{
                    margin: 0,
                    fontSize: 19,
                    fontWeight: 800,
                    color: '#1A2430',
                    textAlign: 'left',
                  }}
                >
                  Tell us about your project
                </h2>
                <p
                  style={{
                    margin: '3px 0 10px',
                    fontSize: 12.5,
                    color: '#64707D',
                    textAlign: 'left',
                  }}
                >
                  Choose the type of project:
                </p>

                {/* Residential vs Commercial Image Cards */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  {[
                    {
                      id: 'Residential',
                      label: 'Residential',
                      img: '/images/hero-home.jpg',
                    },
                    {
                      id: 'Commercial',
                      label: 'Commercial',
                      img: '/images/commercial-building.jpg',
                    },
                  ].map((card) => {
                    const selected = category === card.id;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setCategory(card.id)}
                        style={{
                          position: 'relative',
                          borderRadius: 14,
                          border: selected ? '2px solid #E8852E' : '1.5px solid #E5E8EC',
                          background: '#FFFFFF',
                          padding: 6,
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 6,
                          boxShadow: selected
                            ? '0 4px 12px rgba(232, 133, 46, 0.16)'
                            : 'none',
                        }}
                      >
                        {selected && (
                          <span
                            style={{
                              position: 'absolute',
                              top: -7,
                              right: -5,
                              width: 20,
                              height: 20,
                              borderRadius: '50%',
                              background: '#E8852E',
                              color: '#FFFFFF',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
                              zIndex: 2,
                            }}
                          >
                            <Check size={12} strokeWidth={3} />
                          </span>
                        )}
                        <img
                          src={card.img}
                          alt={card.label}
                          style={{
                            width: '100%',
                            height: 68,
                            objectFit: 'cover',
                            borderRadius: 10,
                          }}
                        />
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: '#1A2430',
                          }}
                        >
                          {card.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Project Type List */}
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    color: '#1A2430',
                    marginBottom: 8,
                    textAlign: 'left',
                  }}
                >
                  Project Type
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                  {PROJECT_TYPES.map((pt) => {
                    const Icon = pt.icon;
                    const active = projectType === pt.id;
                    return (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => setProjectType(pt.id)}
                        style={{
                          width: '100%',
                          border: active ? '1.5px solid #E8852E' : '1px solid #E5E8EC',
                          background: active ? '#FDF3E7' : '#FFFFFF',
                          borderRadius: 10,
                          padding: '8px 12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          cursor: 'pointer',
                          color: '#1A2430',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <Icon
                            size={16}
                            strokeWidth={2}
                            color={active ? '#E8852E' : '#4A5568'}
                          />
                          <span style={{ fontSize: 13, fontWeight: active ? 700 : 600 }}>
                            {pt.label}
                          </span>
                        </div>
                        {active && <Check size={15} color="#E8852E" strokeWidth={2.5} />}
                      </button>
                    );
                  })}
                </div>

                {/* Inputs: Address, Budget, Start Date */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      border: '1px solid #DCE0E5',
                      borderRadius: 10,
                      padding: '8px 11px',
                      background: '#FFFFFF',
                    }}
                  >
                    <MapPin size={16} color="#4A5568" />
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Project Address"
                      style={{
                        border: 'none',
                        outline: 'none',
                        flex: 1,
                        fontSize: 13,
                        color: '#1A2430',
                        background: 'transparent',
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      border: '1px solid #DCE0E5',
                      borderRadius: 10,
                      padding: '8px 11px',
                      background: '#FFFFFF',
                      position: 'relative',
                    }}
                  >
                    <DollarSign size={16} color="#4A5568" />
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      style={{
                        border: 'none',
                        outline: 'none',
                        flex: 1,
                        fontSize: 13,
                        color: budget ? '#1A2430' : '#64707D',
                        background: 'transparent',
                        appearance: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <option value="">Budget Range</option>
                      {BUDGET_RANGES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={15} color="#64707D" />
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      border: '1px solid #DCE0E5',
                      borderRadius: 10,
                      padding: '8px 11px',
                      background: '#FFFFFF',
                    }}
                  >
                    <Calendar size={16} color="#4A5568" />
                    <input
                      type="text"
                      onFocus={(e) => (e.target.type = 'date')}
                      onBlur={(e) => {
                        if (!e.target.value) e.target.type = 'text';
                      }}
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      placeholder="Desired Start Date"
                      style={{
                        border: 'none',
                        outline: 'none',
                        flex: 1,
                        fontSize: 13,
                        color: '#1A2430',
                        background: 'transparent',
                      }}
                    />
                    <Calendar size={15} color="#64707D" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  style={{
                    width: '100%',
                    border: 'none',
                    borderRadius: 999,
                    background: '#E8852E',
                    color: '#FFFFFF',
                    fontSize: 14.5,
                    fontWeight: 700,
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    cursor: 'pointer',
                  }}
                >
                  <span>Continue</span>
                  <ArrowRight size={16} strokeWidth={2.4} />
                </button>
              </>
            )}

            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: '#1A2430' }}>
                  Project Scope & Details
                </h2>
                <p style={{ margin: 0, fontSize: 12.5, color: '#64707D' }}>
                  Help our Baton Rouge team prepare an accurate estimate for your{' '}
                  <strong>{projectType}</strong>.
                </p>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: '#1A2430',
                      marginBottom: 5,
                    }}
                  >
                    Approximate Area (sq. ft.)
                  </label>
                  <input
                    type="text"
                    value={sqft}
                    onChange={(e) => setSqft(e.target.value)}
                    placeholder="e.g. 450 sq ft"
                    style={{
                      width: '100%',
                      border: '1px solid #DCE0E5',
                      borderRadius: 10,
                      padding: '10px 12px',
                      fontSize: 13,
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: '#1A2430',
                      marginBottom: 5,
                    }}
                  >
                    Describe Your Vision
                  </label>
                  <textarea
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Cabinets, flooring, structural changes, or specific materials you have in mind..."
                    style={{
                      width: '100%',
                      border: '1px solid #DCE0E5',
                      borderRadius: 10,
                      padding: '10px 12px',
                      fontSize: 13,
                      outline: 'none',
                      resize: 'none',
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: '#1A2430',
                      marginBottom: 6,
                    }}
                  >
                    Preferred Consultation
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    {['On-Site Visit', 'Phone / Video'].map((mode) => {
                      const active = consultMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setConsultMode(mode)}
                          style={{
                            border: active ? '1.5px solid #E8852E' : '1px solid #DCE0E5',
                            background: active ? '#FDF3E7' : '#FFFFFF',
                            borderRadius: 10,
                            padding: '10px 8px',
                            fontSize: 12.5,
                            fontWeight: 700,
                            color: '#1A2430',
                            cursor: 'pointer',
                          }}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    border: '1.5px dashed #CBD2D9',
                    borderRadius: 12,
                    padding: 14,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    background: '#F9FAFB',
                    color: '#64707D',
                    fontSize: 12.5,
                  }}
                >
                  <Camera size={18} color="#E8852E" />
                  <span>Optional: Attach inspiration photos or blueprints</span>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(3)}
                  style={{
                    width: '100%',
                    marginTop: 6,
                    border: 'none',
                    borderRadius: 999,
                    background: '#E8852E',
                    color: '#FFFFFF',
                    fontSize: 14.5,
                    fontWeight: 700,
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    cursor: 'pointer',
                  }}
                >
                  <span>Continue</span>
                  <ArrowRight size={16} strokeWidth={2.4} />
                </button>
              </div>
            )}

            {step === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: '#1A2430' }}>
                  Contact & Review
                </h2>
                <p style={{ margin: 0, fontSize: 12.5, color: '#64707D' }}>
                  Where should Varnado Builders LLC send your free estimate?
                </p>

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  style={{
                    width: '100%',
                    border: '1px solid #DCE0E5',
                    borderRadius: 10,
                    padding: '10px 12px',
                    fontSize: 13,
                    outline: 'none',
                  }}
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number (e.g. 225-555-0192)"
                  style={{
                    width: '100%',
                    border: '1px solid #DCE0E5',
                    borderRadius: 10,
                    padding: '10px 12px',
                    fontSize: 13,
                    outline: 'none',
                  }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  style={{
                    width: '100%',
                    border: '1px solid #DCE0E5',
                    borderRadius: 10,
                    padding: '10px 12px',
                    fontSize: 13,
                    outline: 'none',
                  }}
                />

                <div
                  style={{
                    background: '#F4F5F7',
                    borderRadius: 12,
                    padding: 12,
                    fontSize: 12,
                    color: '#1A2430',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <div style={{ fontWeight: 800, marginBottom: 2 }}>Summary</div>
                  <div>
                    <strong>Type:</strong> {category} — {projectType}
                  </div>
                  <div>
                    <strong>Address:</strong> {address || 'Baton Rouge, LA'}
                  </div>
                  <div>
                    <strong>Budget:</strong> {budget || 'Flexible'}
                  </div>
                  <div>
                    <strong>Start:</strong> {startDate || 'As soon as possible'}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  style={{
                    width: '100%',
                    marginTop: 6,
                    border: 'none',
                    borderRadius: 999,
                    background: '#E8852E',
                    color: '#FFFFFF',
                    fontSize: 14.5,
                    fontWeight: 700,
                    padding: '12px 16px',
                    cursor: 'pointer',
                  }}
                >
                  Submit Free Estimate Request
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
