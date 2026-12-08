import React from 'react';

export function VarnadoLogo({ compact = false }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: compact ? 8 : 10,
      }}
    >
      <img
        src="/images/varnado-logo.webp"
        alt="Varnado Builders LLC logo"
        style={{
          height: compact ? 26 : 32,
          width: 'auto',
          objectFit: 'contain',
          display: 'block',
          flexShrink: 0,
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          lineHeight: 1.05,
        }}
      >
        <span
          style={{
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: compact ? 13 : 15,
            letterSpacing: '0.06em',
          }}
        >
          VARNADO
        </span>
        <span
          style={{
            color: 'rgba(255,255,255,0.88)',
            fontWeight: 700,
            fontSize: compact ? 7.5 : 8.5,
            letterSpacing: '0.16em',
            marginTop: 1.5,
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
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        border: '1.5px solid rgba(232,133,46,0.35)',
        overflow: 'hidden',
        padding: 4,
      }}
    >
      <img
        src="/images/varnado-logo.webp"
        alt="Varnado Builders LLC"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </div>
  );
}
