import React, { useState } from 'react';
import { Smartphone, LayoutGrid } from 'lucide-react';
import { PhoneFrame } from './components/PhoneFrame';
import { BottomNav } from './components/BottomNav';
import { VarnadoBadge } from './components/VarnadoLogo';
import { HomeScreen } from './screens/HomeScreen';
import { ProjectIntakeScreen } from './screens/ProjectIntakeScreen';
import { MyProjectScreen } from './screens/MyProjectScreen';
import { MessagesScreen } from './screens/MessagesScreen';
import { ProfileScreen } from './screens/ProfileScreen';

export function App() {
  const [viewMode, setViewMode] = useState('interactive'); // 'interactive' | 'gallery'
  const [activeScreen, setActiveScreen] = useState('home'); // 'home' | 'intake' | 'project' | 'messages' | 'profile'
  const [intakePreset, setIntakePreset] = useState({
    category: 'Residential',
    projectType: 'Kitchen Remodel',
  });

  const activeTab =
    activeScreen === 'intake' || activeScreen === 'project' ? 'projects' : activeScreen;

  const openIntake = (category = 'Residential', projectType = 'Kitchen Remodel') => {
    setIntakePreset({ category, projectType });
    setActiveScreen('intake');
  };

  const handleSelectTab = (tab) => {
    if (tab === 'home') setActiveScreen('home');
    else if (tab === 'projects') setActiveScreen('project');
    else if (tab === 'messages') setActiveScreen('messages');
    else if (tab === 'profile') setActiveScreen('profile');
  };

  const renderInteractiveScreen = () => {
    switch (activeScreen) {
      case 'home':
        return (
          <HomeScreen
            onRequestEstimate={() => openIntake('Residential', 'Kitchen Remodel')}
            onTrackProject={() => setActiveScreen('project')}
            onTalkToUs={() => setActiveScreen('messages')}
            onSelectService={(cat, type) => openIntake(cat, type)}
          />
        );
      case 'intake':
        return (
          <ProjectIntakeScreen
            key={`${intakePreset.category}-${intakePreset.projectType}`}
            initialCategory={intakePreset.category}
            initialProjectType={intakePreset.projectType}
            onBack={() => setActiveScreen('home')}
            onGoToMyProject={() => setActiveScreen('project')}
            onMessageTeam={() => setActiveScreen('messages')}
          />
        );
      case 'project':
        return (
          <MyProjectScreen
            onBack={() => setActiveScreen('home')}
            onMessageTeam={() => setActiveScreen('messages')}
          />
        );
      case 'messages':
        return <MessagesScreen onBack={() => setActiveScreen('home')} />;
      case 'profile':
        return (
          <ProfileScreen
            onBack={() => setActiveScreen('home')}
            onStartProject={() => openIntake('Residential', 'Kitchen Remodel')}
            onOpenMessages={() => setActiveScreen('messages')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="studio-shell">
      {/* Desktop Showcase Topbar */}
      <header className="studio-topbar">
        <div className="studio-brand">
          <VarnadoBadge size={38} />
          <div className="studio-brand-text">
            <span className="studio-brand-title">Varnado Builders LLC — Mobile App UI</span>
            <span className="studio-brand-sub">
              General Contractor • Baton Rouge, LA • LA License #41926
            </span>
          </div>
        </div>

        <div className="studio-controls">
          {viewMode === 'interactive' && (
            <div className="quick-jump">
              {[
                { id: 'home', label: 'Home' },
                { id: 'intake', label: 'Start Project' },
                { id: 'project', label: 'My Project' },
                { id: 'messages', label: 'Messages' },
                { id: 'profile', label: 'Profile' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`jump-pill ${activeScreen === item.id ? 'active' : ''}`}
                  onClick={() => setActiveScreen(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          <div className="mode-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={`mode-btn ${viewMode === 'interactive' ? 'active' : ''}`}
              onClick={() => setViewMode('interactive')}
            >
              <Smartphone size={14} />
              <span>Interactive App</span>
            </button>
            <button
              type="button"
              className={`mode-btn ${viewMode === 'gallery' ? 'active' : ''}`}
              onClick={() => setViewMode('gallery')}
            >
              <LayoutGrid size={14} />
              <span>4-Screen Overview</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Stage */}
      {viewMode === 'interactive' ? (
        <PhoneFrame interactive>
          {renderInteractiveScreen()}
          <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} unreadCount={1} />
        </PhoneFrame>
      ) : (
        <div className="gallery-grid">
          {/* Screen 1: Home */}
          <PhoneFrame>
            <HomeScreen
              onRequestEstimate={() => {
                openIntake('Residential', 'Kitchen Remodel');
                setViewMode('interactive');
              }}
              onTrackProject={() => {
                setActiveScreen('project');
                setViewMode('interactive');
              }}
              onTalkToUs={() => {
                setActiveScreen('messages');
                setViewMode('interactive');
              }}
              onSelectService={(cat, type) => {
                openIntake(cat, type);
                setViewMode('interactive');
              }}
            />
            <BottomNav
              activeTab="home"
              onSelectTab={(tab) => {
                handleSelectTab(tab);
                setViewMode('interactive');
              }}
            />
          </PhoneFrame>

          {/* Screen 2: Tell us about your project */}
          <PhoneFrame>
            <ProjectIntakeScreen
              initialCategory="Residential"
              initialProjectType="Kitchen Remodel"
              onBack={() => {
                setActiveScreen('home');
                setViewMode('interactive');
              }}
              onGoToMyProject={() => {
                setActiveScreen('project');
                setViewMode('interactive');
              }}
              onMessageTeam={() => {
                setActiveScreen('messages');
                setViewMode('interactive');
              }}
            />
            <BottomNav
              activeTab="projects"
              onSelectTab={(tab) => {
                handleSelectTab(tab);
                setViewMode('interactive');
              }}
            />
          </PhoneFrame>

          {/* Screen 3: My Project */}
          <PhoneFrame>
            <MyProjectScreen
              onBack={() => {
                setActiveScreen('home');
                setViewMode('interactive');
              }}
              onMessageTeam={() => {
                setActiveScreen('messages');
                setViewMode('interactive');
              }}
            />
            <BottomNav
              activeTab="projects"
              onSelectTab={(tab) => {
                handleSelectTab(tab);
                setViewMode('interactive');
              }}
            />
          </PhoneFrame>

          {/* Screen 4: Project Messages */}
          <PhoneFrame>
            <MessagesScreen
              onBack={() => {
                setActiveScreen('home');
                setViewMode('interactive');
              }}
            />
            <BottomNav
              activeTab="messages"
              onSelectTab={(tab) => {
                handleSelectTab(tab);
                setViewMode('interactive');
              }}
            />
          </PhoneFrame>
        </div>
      )}
    </div>
  );
}

export default App;
