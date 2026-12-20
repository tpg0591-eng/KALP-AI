
import React, { useState } from 'react';
import {
  Film,
  Home,
  Video,
  Image,
  Mic,
  MessageCircle,
  Menu,
  Sparkles,
  Play,
  ChevronRight,
  WandSparkles
} from 'lucide-react';

import AIStudio from './AIStudio.jsx';
import Editor from './Editor.jsx';

import './AIStudio.css';
import './Editor.css';

export default function App() {
  const [page, setPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (nextPage) => {
    setPage(nextPage);
    setMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'ai', label: 'AI Studio', icon: Sparkles },
    { id: 'editor', label: 'Video Editor', icon: Film },
    { id: 'chat', label: 'AI Assistant', icon: MessageCircle }
  ];

  const features = [
    {
      title: 'AI Video Generator',
      description: 'Create videos using your ideas and scripts.',
      icon: Video,
      color: '#2563eb',
      action: 'ai'
    },
    {
      title: 'AI Photo Generator',
      description: 'Turn your imagination into images.',
      icon: Image,
      color: '#9333ea',
      action: 'ai'
    },
    {
      title: 'AI Voice Studio',
      description: 'Explore AI voice creation tools.',
      icon: Mic,
      color: '#0891b2',
      action: 'ai'
    },
    {
      title: 'Video Editor',
      description: 'Import and edit your videos.',
      icon: Film,
      color: '#059669',
      action: 'editor'
    }
  ];

  if (page === 'editor') {
    return (
      <div>
        <button
          onClick={() => navigate('home')}
          style={{
            position: 'fixed',
            top: 10,
            left: 10,
            zIndex: 2000,
            padding: '9px 14px',
            border: '1px solid #475569',
            borderRadius: 8,
            background: '#111827',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          ← Home
        </button>
        <Editor />
      </div>
    );
  }

  if (page === 'ai') {
    return (
      <div>
        <button
          onClick={() => navigate('home')}
          style={{
            position: 'fixed',
            top: 10,
            left: 10,
            zIndex: 2000,
            padding: '9px 14px',
            border: '1px solid #475569',
            borderRadius: 8,
            background: '#111827',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          ← Home
        </button>
        <AIStudio />
      </div>
    );
  }

  if (page === 'chat') {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#090d18',
        color: 'white',
        padding: 30
      }}>
        <button onClick={() => navigate('home')}>← Home</button>
        <h1>AI Assistant</h1>
        <p>AI Assistant interface will be connected here.</p>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#090d18',
      color: '#fff',
      fontFamily: 'Arial, sans-serif'
    }}>

      <header style={{
        minHeight: 70,
        padding: '12px 22px',
        background: '#111827',
        borderBottom: '1px solid #263247',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12
      }}>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12
        }}>
          <div style={{
            width: 43,
            height: 43,
            borderRadius: 12,
            background: 'linear-gradient(135deg,#2563eb,#9333ea)',
            display: 'grid',
            placeItems: 'center'
          }}>
            <WandSparkles size={24} />
          </div>

          <div>
            <h2 style={{ margin: 0, fontSize: 19 }}>
              KALP AI
            </h2>
            <small style={{ color: '#94a3b8' }}>
              Your Creative AI Studio
            </small>
          </div>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: '#263449',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            padding: 10,
            cursor: 'pointer'
          }}
        >
          <Menu size={22} />
        </button>
      </header>

      {menuOpen && (
        <nav style={{
          background: '#172033',
          padding: 12,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10
        }}>
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                style={{
                  padding: '10px 14px',
                  background: '#263449',
                  border: '1px solid #334155',
                  borderRadius: 8,
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <Icon size={17} />
                {item.label}
              </button>
            );
          })}
        </nav>
      )}

      <main style={{
        maxWidth: 1200,
        margin: 'auto',
        padding: '35px 20px'
      }}>

        <section style={{
          padding: '35px 25px',
          borderRadius: 20,
          background: 'linear-gradient(120deg,#172554,#312e81,#581c87)',
          border: '1px solid #4338ca'
        }}>
          <span style={{
            color: '#bfdbfe',
            fontSize: 12,
            letterSpacing: 2
          }}>
            WELCOME TO KALP AI
          </span>

          <h1 style={{
            fontSize: 'clamp(28px,5vw,46px)',
            margin: '14px 0'
          }}>
            Create Something Amazing
          </h1>

          <p style={{
            color: '#dbeafe',
            maxWidth: 550,
            lineHeight: 1.7
          }}>
            Create videos, images and voices, and edit your
            creative projects in one AI studio.
          </p>

          <button
            onClick={() => navigate('ai')}
            style={{
              padding: '13px 20px',
              background: 'white',
              color: '#1e1b4b',
              border: 'none',
              borderRadius: 9,
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}
          >
            <Play size={17} />
            Explore AI Studio
          </button>
        </section>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          margin: '35px 0 20px'
        }}>
          <h2 style={{ fontSize: 21, margin: 0 }}>
            Creative Tools
          </h2>
          <Sparkles color="#60a5fa" />
        </div>

        <section style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
          gap: 17
        }}>
          {features.map(feature => {
            const Icon = feature.icon;

            return (
              <button
                key={feature.title}
                onClick={() => navigate(feature.action)}
                style={{
                  textAlign: 'left',
                  padding: 22,
                  minHeight: 180,
                  background: '#111827',
                  border: '1px solid #263247',
                  borderRadius: 15,
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  width: 45,
                  height: 45,
                  borderRadius: 12,
                  background: feature.color,
                  display: 'grid',
                  placeItems: 'center',
                  marginBottom: 18
                }}>
                  <Icon size={23} />
                </div>

                <h3 style={{
                  fontSize: 16,
                  margin: '0 0 9px'
                }}>
                  {feature.title}
                </h3>

                <p style={{
                  color: '#94a3b8',
                  fontSize: 12,
                  lineHeight: 1.6
                }}>
                  {feature.description}
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'flex-end'
                }}>
                  <ChevronRight color="#60a5fa" size={20} />
                </div>
              </button>
            );
          })}
        </section>

        <section style={{
          marginTop: 30,
          padding: 22,
          background: '#111827',
          border: '1px solid #263247',
          borderRadius: 15
        }}>
          <h3>Start Your Creative Journey</h3>
          <p style={{
            color: '#94a3b8',
            fontSize: 13,
            lineHeight: 1.7
          }}>
            Choose a creative tool above to open its workspace.
            More KALP AI features can be added as the project grows.
          </p>
        </section>

      </main>

      <footer style={{
        padding: 20,
        textAlign: 'center',
        color: '#64748b',
        borderTop: '1px solid #263247',
        fontSize: 12
      }}>
        © 2026 KALP AI Studio
      </footer>

    </div>
  );
}
