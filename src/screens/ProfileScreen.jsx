import React from 'react';
import {
  ChevronLeft,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  FileText,
  ChevronRight,
} from 'lucide-react';
import { VarnadoBadge } from '../components/VarnadoLogo';

export function ProfileScreen({ onBack, onStartProject, onOpenMessages }) {
  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="app-topbar">
        <button type="button" className="icon-btn" aria-label="Back" onClick={onBack}>
          <ChevronLeft size={22} strokeWidth={2.3} />
        </button>
        <div className="app-topbar-title">Client Profile</div>
        <div style={{ width: 34 }} />
      </div>

      <div className="app-scroll" style={{ padding: '16px', background: '#FAFBFD' }}>
        {/* Client Card */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            padding: 16,
            border: '1px solid #E5E8EC',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: '#1E2D3E',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 17,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            BR
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 15.5, fontWeight: 800, color: '#1A2430' }}>
              Baton Rouge Homeowner
            </div>
            <div style={{ fontSize: 12.5, color: '#64707D', marginTop: 2 }}>
              Active Project: Kitchen Renovation (65%)
            </div>
          </div>
        </div>

        {/* Contractor Info Card */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            padding: 16,
            border: '1px solid #E5E8EC',
            marginBottom: 14,
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <VarnadoBadge size={38} />
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 800, color: '#1A2430' }}>
                Varnado Builders LLC
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 11.5,
                  color: '#2E9E5B',
                  fontWeight: 700,
                }}
              >
                <ShieldCheck size={13} />
                <span>LA Licensed Contractor #41926</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 12.5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#1A2430' }}>
              <MapPin size={15} color="#E8852E" />
              <span>4626 Sherwood Common, Suite 403, Baton Rouge, LA 70816</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#1A2430' }}>
              <Phone size={15} color="#E8852E" />
              <span>(985) 634-1420</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#1A2430' }}>
              <Mail size={15} color="#E8852E" />
              <span>gregbuilt@yahoo.com</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            border: '1px solid #E5E8EC',
            overflow: 'hidden',
          }}
        >
          <button
            type="button"
            onClick={onStartProject}
            style={{
              width: '100%',
              border: 'none',
              borderBottom: '1px solid #ECEEF1',
              background: '#FFFFFF',
              padding: '13px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              fontSize: 13.5,
              fontWeight: 700,
              color: '#1A2430',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <FileText size={16} color="#E8852E" />
              Request Another Free Estimate
            </span>
            <ChevronRight size={16} color="#8D97A3" />
          </button>
          <button
            type="button"
            onClick={onOpenMessages}
            style={{
              width: '100%',
              border: 'none',
              background: '#FFFFFF',
              padding: '13px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              fontSize: 13.5,
              fontWeight: 700,
              color: '#1A2430',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <Phone size={16} color="#E8852E" />
              Contact Project Coordinator
            </span>
            <ChevronRight size={16} color="#8D97A3" />
          </button>
        </div>
      </div>
    </div>
  );
}
