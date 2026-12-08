import React from 'react';

export function VarnadoLogo({ compact = false }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: compact ? 'row' : 'column',
        alignItems: 'center',
        gap: compact ? 8 : 4,
      }}
    >
      <svg
        width={compact ? 32 : 70}
        height={compact ? 22 : 34}
        viewBox="0 0 80 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer orange pitched roofline */}
        <path
          d="M6 25L40 4L74 25"
          stroke="#E8852E"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Chimney */}
        <path
          d="M55 11V6H62V15"
          stroke="#E8852E"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner white roof accent */}
        <path
          d="M17 29L40 13L63 29"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* 4-pane window */}
        <rect x="34.5" y="22" width="4.5" height="4.5" rx="0.8" fill="#E8852E" />
        <rect x="41" y="22" width="4.5" height="4.5" rx="0.8" fill="#E8852E" />
        <rect x="34.5" y="28.5" width="4.5" height="4.5" rx="0.8" fill="#E8852E" />
        <rect x="41" y="28.5" width="4.5" height="4.5" rx="0.8" fill="#E8852E" />
      </svg>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: compact ? 'flex-start' : 'center',
          lineHeight: 1.05,
        }}
      >
        <span
          style={{
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: compact ? 13 : 19,
            letterSpacing: '0.06em',
          }}
        >
          VARNADO
        </span>
        <span
          style={{
            color: 'rgba(255,255,255,0.88)',
            fontWeight: 700,
            fontSize: compact ? 8 : 10,
            letterSpacing: '0.16em',
            marginTop: 2,
          }}
        >
          BUILDERS LLC
        </span>
      </div>
    </div>
  );
}

export function VarnadoBadge({ size = 34 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: '#1E2D3E',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        border: '1.5px solid rgba(232,133,46,0.35)',
      }}
    >
      <svg
        width={size * 0.62}
        height={size * 0.42}
        viewBox="0 0 80 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 26L40 5L72 26"
          stroke="#E8852E"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 30L40 16L60 30"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="34" y="24" width="5" height="5" fill="#E8852E" />
        <rect x="41" y="24" width="5" height="5" fill="#E8852E" />
      </svg>
      <span
        style={{
          color: '#FFFFFF',
          fontSize: Math.max(5, Math.round(size * 0.14)),
          fontWeight: 800,
          letterSpacing: '0.04em',
          marginTop: 1,
        }}
      >
        VARNADO
      </span>
    </div>
  );
}
