
import React, { useState } from 'react';
import {
  Home,
  Film,
  Sparkles,
  MessageCircle,
  Menu,
  X,
  Bot,
  Video
} from 'lucide-react';

import AIStudio from './components/AIStudio.jsx';
import Editor from './Editor.jsx';
import ChatAssistant from './ChatAssistant.jsx';

import './components/AIStudio.css';
import './Editor.css';
import './ChatAssistant.css';

export default function App() {
  const [page, setPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (newPage) => {
    setPage(newPage);
    setMenuOpen(false);
  };

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'ai', label: 'AI Studio', icon: Sparkles },
    { id: 'editor', label: 'Video Editor', icon: Film },
    { id: 'chat', label: 'AI Assistant', icon: MessageCircle }
  ];

  return (
    <div className="app-container">

      <header className="app-header">
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className="app-logo">
          <Bot size={27} />
          <span>KALP AI</span>
        </div>

        <div className="header-right">
          <Sparkles size={20} />
        </div>
      </header>

      <div className="app-layout">

        <aside className={`app-sidebar ${menuOpen ? 'open' : ''}`}>
          <h3>WORKSPACE</h3>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`sidebar-item ${
                  page === item.id ? 'active' : ''
                }`}
                onClick={() => navigate(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="sidebar-footer">
            <Sparkles size={18} />
            <span>Powered by KALP AI</span>
          </div>
        </aside>

        <main className="main-content">

          {page === 'home' && (
            <div className="home-page">

              <div className="welcome-section">
                <span className="welcome-tag">
                  <Sparkles size={15} /> AI CREATIVE PLATFORM
                </span>

                <h1>Welcome to KALP AI</h1>

                <p>
                  Create videos, images, voice and more
                  with your AI creative workspace.
                </p>
              </div>

              <div className="feature-grid">

                <button
                  className="feature-card"
                  onClick={() => navigate('ai')}
                >
                  <Sparkles size={30} />
                  <h3>AI Studio</h3>
                  <p>AI Video, Photo and Voice Creation</p>
                </button>

                <button
                  className="feature-card"
                  onClick={() => navigate('editor')}
                >
                  <Video size={30} />
                  <h3>Video Editor</h3>
                  <p>Edit and customize your videos</p>
                </button>

                <button
                  className="feature-card"
                  onClick={() => navigate('chat')}
                >
                  <MessageCircle size={30} />
                  <h3>AI Assistant</h3>
                  <p>Ask questions and get AI assistance</p>
                </button>

              </div>
            </div>
          )}

          {page === 'ai' && <AIStudio />}

          {page === 'editor' && <Editor />}

          {page === 'chat' && <ChatAssistant />}

        </main>
      </div>
    </div>
  );
}
