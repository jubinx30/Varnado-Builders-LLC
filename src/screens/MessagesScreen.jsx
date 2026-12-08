import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronLeft,
  Phone,
  Paperclip,
  Send,
  CheckCheck,
  X,
} from 'lucide-react';
import { VarnadoBadge } from '../components/VarnadoLogo';

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'team',
    text: "Hi! We're ready to schedule your site visit. Would Thursday or Friday work better for you?",
    time: '9:15 AM',
    showAvatar: false,
  },
  {
    id: 2,
    sender: 'user',
    text: 'Thursday works great!',
    time: '9:32 AM',
  },
  {
    id: 3,
    sender: 'team',
    text: "Perfect. We'll confirm the time shortly. Also, just checking — do you want to proceed with the selected cabinet style?",
    time: '9:45 AM',
    showAvatar: true,
  },
  {
    id: 4,
    sender: 'user',
    text: "Yes, please. Here's a photo of the style we like.",
    time: '10:12 AM',
    image: '/images/kitchen-renovation.jpg',
    imageTime: '10:13 AM',
  },
];

export function MessagesScreen({ onBack }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');
  const [showCallModal, setShowCallModal] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

    const newMsg = {
      id: Date.now(),
      sender: 'user',
      text: trimmed,
      time: timeStr,
    };

    setMessages((prev) => [...prev, newMsg]);
    setDraft('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'team',
          text: 'Got it! Our Baton Rouge project coordinator has noted that for your Thursday walkthrough.',
          time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
          showAvatar: true,
        },
      ]);
    }, 800);
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      {/* Navy Top Header */}
      <div className="app-topbar">
        <button type="button" className="icon-btn" aria-label="Back" onClick={onBack}>
          <ChevronLeft size={22} strokeWidth={2.3} />
        </button>
        <div className="app-topbar-title">Project Messages</div>
        <div style={{ width: 34 }} />
      </div>

      {/* Team Sub-header */}
      <div
        style={{
          padding: '10px 14px',
          background: '#FFFFFF',
          borderBottom: '1px solid #ECEEF1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <VarnadoBadge size={36} />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#1A2430', lineHeight: 1.2 }}>
              Varnado Builders Team
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11.5,
                color: '#64707D',
                marginTop: 2,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#2E9E5B',
                  display: 'inline-block',
                }}
              />
              <span>Online</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowCallModal(true)}
          style={{
            border: '1px solid #DCE0E5',
            background: '#F4F5F7',
            borderRadius: 999,
            padding: '6px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            fontSize: 12.5,
            fontWeight: 700,
            color: '#1A2430',
            cursor: 'pointer',
          }}
        >
          <Phone size={13} fill="#1A2430" />
          <span>Call</span>
        </button>
      </div>

      {/* Chat Thread */}
      <div
        className="app-scroll"
        style={{
          padding: '12px 14px',
          background: '#FAFBFD',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          if (!isUser) {
            return (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  maxWidth: '86%',
                }}
              >
                {msg.showAvatar && <VarnadoBadge size={28} />}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      background: '#EEF0F3',
                      color: '#1A2430',
                      padding: '10px 13px',
                      borderRadius: '14px 14px 14px 4px',
                      fontSize: 13,
                      lineHeight: 1.4,
                      textAlign: 'left',
                    }}
                  >
                    {msg.text}
                  </div>
                  <span style={{ fontSize: 10.5, color: '#8D97A3', marginTop: 3 }}>
                    {msg.time}
                  </span>
                </div>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                alignSelf: 'flex-end',
                maxWidth: '84%',
              }}
            >
              <div
                style={{
                  background: '#1E2D3E',
                  color: '#FFFFFF',
                  padding: '10px 13px',
                  borderRadius: '14px 14px 4px 14px',
                  fontSize: 13,
                  lineHeight: 1.4,
                  textAlign: 'left',
                }}
              >
                {msg.text}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 10.5,
                  color: '#8D97A3',
                  marginTop: 3,
                }}
              >
                <span>{msg.time}</span>
                <CheckCheck size={13} color="#4B637D" />
              </div>

              {msg.image && (
                <div
                  style={{
                    marginTop: 6,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                  }}
                >
                  <img
                    src={msg.image}
                    alt="Selected cabinet style"
                    style={{
                      width: 215,
                      height: 112,
                      objectFit: 'cover',
                      borderRadius: 12,
                      boxShadow: '0 3px 10px rgba(0,0,0,0.09)',
                    }}
                  />
                  <span style={{ fontSize: 10.5, color: '#8D97A3', marginTop: 3 }}>
                    {msg.imageTime}
                  </span>
                </div>
              )}
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Bottom Message Composer */}
      <form
        onSubmit={handleSend}
        style={{
          padding: '8px 12px',
          background: '#FFFFFF',
          borderTop: '1px solid #ECEEF1',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: '#F4F5F7',
            borderRadius: 999,
            padding: '7px 12px',
            border: '1px solid #E5E8EC',
          }}
        >
          <Paperclip size={16} color="#64707D" style={{ cursor: 'pointer', flexShrink: 0 }} />
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type a message..."
            style={{
              border: 'none',
              outline: 'none',
              background: 'transparent',
              flex: 1,
              fontSize: 13,
              color: '#1A2430',
            }}
          />
        </div>
        <button
          type="submit"
          aria-label="Send message"
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: 'none',
            background: '#E8852E',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <Send size={16} />
        </button>
      </form>

      {/* Call Sheet */}
      {showCallModal && (
        <div className="sheet-backdrop" onClick={() => setShowCallModal(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <strong style={{ fontSize: 16, color: '#1A2430' }}>Call Varnado Builders LLC</strong>
              <button
                type="button"
                onClick={() => setShowCallModal(false)}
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
            <p style={{ fontSize: 13, color: '#64707D', margin: '0 0 14px' }}>
              Direct line for Baton Rouge project estimates and active site coordination:
            </p>
            <a
              href="tel:+19856341420"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                width: '100%',
                borderRadius: 999,
                background: '#E8852E',
                color: '#FFFFFF',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: 14.5,
                padding: '12px 16px',
              }}
            >
              <Phone size={16} />
              <span>Call (985) 634-1420</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
