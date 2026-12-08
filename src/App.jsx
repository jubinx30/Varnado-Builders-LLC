import React, { useState } from 'react';
import { PhoneFrame } from './components/PhoneFrame';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './screens/HomeScreen';
import { ProjectIntakeScreen } from './screens/ProjectIntakeScreen';
import { MyProjectScreen } from './screens/MyProjectScreen';
import { MessagesScreen } from './screens/MessagesScreen';
import { ProfileScreen } from './screens/ProfileScreen';

export function App() {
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
      <PhoneFrame interactive>
        {renderInteractiveScreen()}
        <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} unreadCount={1} />
      </PhoneFrame>
    </div>
  );
}

export default App;
