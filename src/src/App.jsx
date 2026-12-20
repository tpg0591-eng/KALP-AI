
import React, { useRef, useState } from 'react';

export default function App() {
  const [page, setPage] = useState('home');
  const [videoURL, setVideoURL] = useState('');
  const [projectName, setProjectName] = useState('Untitled Project');
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(100);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [ratio, setRatio] = useState('9:16');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [tool, setTool] = useState('Media');
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  const videoRef = useRef(null);
  const fileRef = useRef(null);

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return '00:00';
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const importVideo = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (videoURL) URL.revokeObjectURL(videoURL);

    const url = URL.createObjectURL(file);
    setVideoURL(url);
    setProjectName(file.name.replace(/\.[^/.]+$/, ''));
    setCurrentTime(0);
  };

  const playVideo = () => {
    videoRef.current?.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  const pauseVideo = () => {
    videoRef.current?.pause();
    setPlaying(false);
  };

  const changeSpeed = (value) => {
    const next = Number(value);
    setSpeed(next);
    if (videoRef.current) videoRef.current.playbackRate = next;
  };

  const changeVolume = (value) => {
    const next = Number(value);
    setVolume(next);
    if (videoRef.current) videoRef.current.volume = next / 100;
  };

  const updateSetting = (name, value) => {
    const next = Number(value);

    setHistory((old) => [...old, {
      brightness, contrast, saturation
    }]);
    setFuture([]);

    if (name === 'brightness') setBrightness(next);
    if (name === 'contrast') setContrast(next);
    if (name === 'saturation') setSaturation(next);
  };

  const undo = () => {
    if (!history.length) return;
    const previous = history[history.length - 1];

    setFuture((old) => [...old, {
      brightness, contrast, saturation
    }]);

    setBrightness(previous.brightness);
    setContrast(previous.contrast);
    setSaturation(previous.saturation);
    setHistory((old) => old.slice(0, -1));
  };

  const redo = () => {
    if (!future.length) return;
    const next = future[future.length - 1];

    setHistory((old) => [...old, {
      brightness, contrast, saturation
    }]);

    setBrightness(next.brightness);
    setContrast(next.contrast);
    setSaturation(next.saturation);
    setFuture((old) => old.slice(0, -1));
  };

  const seekVideo = (value) => {
    if (videoRef.current && duration) {
      videoRef.current.currentTime = Number(value);
      setCurrentTime(Number(value));
    }
  };

  const openEditor = () => {
    setPage('editor');
  };

  const editorTools = [
    'Media',
    'Audio',
    'Text',
    'Stickers',
    'Effects',
    'Filters',
    'Transitions',
    'Captions'
  ];

  const filterStyle = {
    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`
  };

  return (
    <div className="app-container">

      <aside className="sidebar">
        <div className="logo">
          <h1>KALP <span>AI</span></h1>
        </div>

        <nav className="sidebar-menu">
          <button onClick={() => setPage('home')}>⌂ Home</button>
          <button onClick={() => setPage('projects')}>▣ My Projects</button>
          <button onClick={() => setPage('templates')}>▤ Templates</button>
          <button onClick={() => setPage('ai-video')}>✦ AI Video</button>
          <button onClick={() => setPage('ai-image')}>▧ AI Image</button>
          <button onClick={() => setPage('ai-voice')}>♫ AI Voice</button>
        </nav>

        <div className="sidebar-footer">
          <button onClick={() => setPage('settings')}>⚙ Settings</button>
          <button onClick={() => setPage('help')}>? Help & Support</button>
        </div>
      </aside>

      <main className="main-content">

        {page === 'home' && (
          <>
            <header className="top-header">
              <div>
                <h2>Creative Studio</h2>
                <p>Welcome to KALP AI Editor</p>
              </div>
              <button onClick={openEditor}>+ New Project</button>
            </header>

            <section className="welcome-banner">
              <div>
                <h1>Create Your Next Masterpiece</h1>
                <p>Edit videos, create AI images, generate voices and more.</p>
                <button onClick={openEditor}>+ Create New Project</button>
              </div>
            </section>

            <section className="quick-tools">
              <h2>AI Creative Tools</h2>
              <div className="tools-grid">
                <button onClick={openEditor}>
                  <span>🎬</span>
                  <strong>Video Editor</strong>
                  <small>Edit your videos</small>
                </button>

                <button onClick={() => setPage('ai-video')}>
                  <span>✨</span>
                  <strong>AI Video</strong>
                  <small>Generate AI videos</small>
                </button>

                <button onClick={() => setPage('ai-image')}>
                  <span>🖼</span>
                  <strong>AI Image</strong>
                  <small>Create pictures</small>
                </button>

                <button onClick={() => setPage('ai-voice')}>
                  <span>🎙</span>
                  <strong>AI Voice</strong>
                  <small>Generate voices</small>
                </button>

                <button onClick={() => setPage('ai-voice')}>
                  <span>🔊</span>
                  <strong>Text to Speech</strong>
                  <small>Convert text to voice</small>
                </button>

                <button onClick={openEditor}>
                  <span>💬</span>
                  <strong>Auto Captions</strong>
                  <small>Subtitle workspace</small>
                </button>
              </div>
            </section>

            <section className="recent-projects">
              <h2>Recent Projects</h2>
              <p>{videoURL ? projectName : 'No projects created yet.'}</p>
            </section>
          </>
        )}

        {page === 'editor' && (
          <>
            <header className="editor-header">
              <button onClick={() => setPage('home')}>← Home</button>

              <input
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                aria-label="Project name"
              />

              <button onClick={undo} disabled={!history.length}>↶ Undo</button>
              <button onClick={redo} disabled={!future.length}>↷ Redo</button>
              <button onClick={() => fileRef.current?.click()}>
                Import Video
              </button>
              <button onClick={() => alert('Export feature will be added next.')}>
                Export
              </button>
            </header>

            <div className="editor-layout">

              <aside className="editor-sidebar">
                {editorTools.map((name) => (
                  <button
                    key={name}
                    className={tool === name ? 'active' : ''}
                    onClick={() => {
                      setTool(name);
                      if (name === 'Media') fileRef.current?.click();
                    }}
                  >
                    {name}
                  </button>
                ))}
              </aside>

              <section className="preview-area">
                <div className="preview-heading">
                  <h3>Preview</h3>

                  <select
                    value={ratio}
                    onChange={(e) => setRatio(e.target.value)}
                  >
                    <option value="9:16">9:16 Portrait</option>
                    <option value="16:9">16:9 Landscape</option>
                    <option value="1:1">1:1 Square</option>
                  </select>
                </div>

                <div
                  className={`video-preview ratio-${ratio.replace(':', '-')}`}
                  style={filterStyle}
                >
                  {videoURL ? (
                    <video
                      ref={videoRef}
                      src={videoURL}
                      playsInline
                      onLoadedMetadata={(e) => setDuration(e.target.duration)}
                      onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
                      onEnded={() => setPlaying(false)}
                    />
                  ) : (
                    <div className="preview-placeholder">
                      <span>🎬</span>
                      <p>Import a video to start editing</p>
                      <button onClick={() => fileRef.current?.click()}>
                        Choose Video
                      </button>
                    </div>
                  )}
                </div>

                <div className="playback-controls">
                  <button onClick={playVideo} disabled={!videoURL}>▶</button>
                  <button onClick={pauseVideo} disabled={!videoURL}>Ⅱ</button>

                  <span>{formatTime(currentTime)}</span>

                  <input
                    type="range"
                    min="0"
                    max={duration || 100}
                    value={Math.min(currentTime, duration || 100)}
                    onChange={(e) => seekVideo(e.target.value)}
                    disabled={!videoURL}
                  />

                  <span>{formatTime(duration)}</span>
                </div>
              </section>

              <aside className="properties-panel">
                <h3>Properties</h3>

                <label>Playback Speed</label>
                <select
                  value={speed}
                  onChange={(e) => changeSpeed(e.target.value)}
                >
                  <option value="0.5">0.5x</option>
                  <option value="1">1x</option>
                  <option value="1.5">1.5x</option>
                  <option value="2">2x</option>
                </select>

                <label>Volume</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => changeVolume(e.target.value)}
                />

                <label>Brightness</label>
                <input
                  type="range"
                  min="0"
                  max="200"
                  value={brightness}
                  onChange={(e) => updateSetting('brightness', e.target.value)}
                />

                <label>Contrast</label>
                <input
                  type="range"
                  min="0"
                  max="200"
                  value={contrast}
                  onChange={(e) => updateSetting('contrast', e.target.value)}
                />

                <label>Saturation</label>
                <input
                  type="range"
                  min="0"
                  max="200"
                  value={saturation}
                  onChange={(e) => updateSetting('saturation', e.target.value)}
                />
              </aside>

            </div>

            <section className="timeline-area">
              <div className="timeline-heading">
                <h3>Timeline Editor</h3>
                <span>{formatTime(currentTime)} / {formatTime(duration)}</span>
              </div>

              <div className="timeline-ruler">
                <span>00:00</span>
                <span>00:05</span>
                <span>00:10</span>
                <span>00:15</span>
                <span>00:20</span>
              </div>

              <div className="timeline-track">
                <strong>Video Track</strong>
                {videoURL && <span className="clip-block">{projectName}</span>}
              </div>

              <div className="timeline-track">
                <strong>Audio Track</strong>
              </div>

              <div className="timeline-track">
                <strong>Text Track</strong>
              </div>
            </section>

            <input
              ref={fileRef}
              type="file"
              accept="video/*"
              hidden
              onChange={importVideo}
            />
          </>
        )}

        {!['home', 'editor'].includes(page) && (
          <section className="other-screen">
            <button onClick={() => setPage('home')}>← Back to Home</button>
            <h2>{page.replace('-', ' ').toUpperCase()}</h2>
            <p>This workspace will be developed in a future update.</p>
          </section>
        )}

      </main>
    </div>
  );
}
