
import React, { useRef, useState } from 'react';
import {
  Upload,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Scissors,
  Trash2,
  Volume2,
  Sun,
  Contrast,
  Gauge,
  Smartphone,
  Monitor,
  Square,
  Film,
  Download,
  Plus,
  RotateCcw
} from 'lucide-react';

export default function Editor() {
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  const [videoURL, setVideoURL] = useState('');
  const [videoName, setVideoName] = useState('');
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(100);
  const [speed, setSpeed] = useState(1);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [ratio, setRatio] = useState('16:9');
  const [message, setMessage] = useState('');

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return '00:00';

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${String(minutes).padStart(2, '0')}:${String(
      seconds
    ).padStart(2, '0')}`;
  };

  const importVideo = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setMessage('कृपया सही वीडियो फाइल चुनें।');
      return;
    }

    if (videoURL) {
      URL.revokeObjectURL(videoURL);
    }

    const url = URL.createObjectURL(file);

    setVideoURL(url);
    setVideoName(file.name);
    setCurrentTime(0);
    setDuration(0);
    setPlaying(false);
    setMessage('वीडियो सफलतापूर्वक Import हुआ।');
  };

  const togglePlay = async () => {
    const video = videoRef.current;

    if (!video || !videoURL) return;

    try {
      if (video.paused) {
        await video.play();
        setPlaying(true);
      } else {
        video.pause();
        setPlaying(false);
      }
    } catch {
      setMessage('वीडियो चलाने में समस्या हुई।');
    }
  };

  const seekVideo = (value) => {
    const video = videoRef.current;

    if (!video) return;

    video.currentTime = Number(value);
    setCurrentTime(Number(value));
  };

  const updateVolume = (value) => {
    setVolume(Number(value));

    if (videoRef.current) {
      videoRef.current.volume = Number(value) / 100;
    }
  };

  const updateSpeed = (value) => {
    setSpeed(Number(value));

    if (videoRef.current) {
      videoRef.current.playbackRate = Number(value);
    }
  };

  const resetSettings = () => {
    setBrightness(100);
    setContrast(100);
    setVolume(100);
    setSpeed(1);

    if (videoRef.current) {
      videoRef.current.volume = 1;
      videoRef.current.playbackRate = 1;
    }

    setMessage('सेटिंग रीसेट हो गई।');
  };

  const removeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }

    if (videoURL) {
      URL.revokeObjectURL(videoURL);
    }

    setVideoURL('');
    setVideoName('');
    setCurrentTime(0);
    setDuration(0);
    setPlaying(false);
    setMessage('वीडियो हटा दिया गया।');

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const exportVideo = () => {
    if (!videoURL) {
      setMessage('पहले वीडियो Import करें।');
      return;
    }

    setMessage(
      'यह Export बटन अभी तैयार नहीं है। वास्तविक वीडियो Export के लिए Rendering Engine जोड़ना होगा।'
    );
  };

  return (
    <div className="video-editor">

      {/* HEADER */}

      <header className="editor-topbar">

        <div className="editor-brand">
          <div className="editor-brand-icon">
            <Film size={23} />
          </div>

          <div>
            <h2>KALP AI EDITOR</h2>
            <span>Professional Video Studio</span>
          </div>
        </div>

        <div className="editor-top-actions">
          <button
            className="editor-import-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={17} />
            Import Video
          </button>

          <button
            className="editor-export-btn"
            onClick={exportVideo}
          >
            <Download size={17} />
            Export
          </button>
        </div>

      </header>

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        hidden
        onChange={importVideo}
      />

      {/* EDITOR WORKSPACE */}

      <div className="editor-workspace">

        {/* LEFT TOOLBAR */}

        <aside className="editor-tools-panel">

          <h3>TOOLS</h3>

          <button
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={20} />
            <span>Media</span>
          </button>

          <button
            onClick={() => setMessage('Trim controls are ready for future editing integration.')}
          >
            <Scissors size={20} />
            <span>Trim</span>
          </button>

          <button
            onClick={() => setMessage('Audio editing tools will be added next.')}
          >
            <Volume2 size={20} />
            <span>Audio</span>
          </button>

          <button
            onClick={() => setMessage('Effects panel will be added soon.')}
          >
            <Sun size={20} />
            <span>Effects</span>
          </button>

        </aside>

        {/* VIDEO PREVIEW */}

        <main className="editor-preview-panel">

          <div className="editor-preview-heading">
            <div>
              <h3>Video Preview</h3>
              <p>{videoName || 'Untitled Project'}</p>
            </div>

            <span className="editor-live-label">
              PREVIEW
            </span>
          </div>

          <div className={`editor-video-frame ratio-${ratio.replace(':', '-')}`}>

            {videoURL ? (
              <video
                ref={videoRef}
                src={videoURL}
                playsInline
                onLoadedMetadata={(event) => {
                  setDuration(event.currentTarget.duration);
                }}
                onTimeUpdate={(event) => {
                  setCurrentTime(event.currentTarget.currentTime);
                }}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                style={{
                  filter: `brightness(${brightness}%) contrast(${contrast}%)`
                }}
              />
            ) : (
              <div className="editor-empty-preview">
                <Film size={55} />

                <h3>Your Video Preview</h3>

                <p>Import a video to start editing.</p>

                <button
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Plus size={17} />
                  Add Video
                </button>
              </div>
            )}

          </div>

          {/* PLAYBACK */}

          <div className="editor-playback">

            <button
              disabled={!videoURL}
              onClick={() => seekVideo(0)}
              title="Go to beginning"
            >
              <SkipBack size={18} />
            </button>

            <button
              className="editor-main-play"
              disabled={!videoURL}
              onClick={togglePlay}
            >
              {playing ? <Pause size={21} /> : <Play size={21} />}
            </button>

            <button
              disabled={!videoURL}
              onClick={() => seekVideo(duration)}
              title="Go to end"
            >
              <SkipForward size={18} />
            </button>

            <span>
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>

          </div>

          {/* SEEK BAR */}

          <input
            className="editor-seekbar"
            type="range"
            min="0"
            max={duration || 100}
            step="0.01"
            value={currentTime}
            disabled={!videoURL}
            onChange={(event) => seekVideo(event.target.value)}
          />

        </main>

        {/* RIGHT SETTINGS */}

        <aside className="editor-properties">

          <h3>Properties</h3>

          <div className="editor-property-group">
            <label>
              <Sun size={16} />
              Brightness
              <span>{brightness}%</span>
            </label>

            <input
              type="range"
              min="0"
              max="200"
              value={brightness}
              onChange={(event) =>
                setBrightness(Number(event.target.value))
              }
            />
          </div>

          <div className="editor-property-group">
            <label>
              <Contrast size={16} />
              Contrast
              <span>{contrast}%</span>
            </label>

            <input
              type="range"
              min="0"
              max="200"
              value={contrast}
              onChange={(event) =>
                setContrast(Number(event.target.value))
              }
            />
          </div>

          <div className="editor-property-group">
            <label>
              <Volume2 size={16} />
              Volume
              <span>{volume}%</span>
            </label>

            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(event) =>
                updateVolume(event.target.value)
              }
            />
          </div>

          <div className="editor-property-group">
            <label>
              <Gauge size={16} />
              Playback Speed
            </label>

            <select
              value={speed}
              onChange={(event) =>
                updateSpeed(event.target.value)
              }
            >
              <option value="0.25">0.25x</option>
              <option value="0.5">0.5x</option>
              <option value="0.75">0.75x</option>
              <option value="1">1x Normal</option>
              <option value="1.25">1.25x</option>
              <option value="1.5">1.5x</option>
              <option value="2">2x</option>
            </select>
          </div>

          <div className="editor-property-group">
            <label>Video Ratio</label>

            <div className="editor-ratio-buttons">

              <button
                className={ratio === '9:16' ? 'active' : ''}
                onClick={() => setRatio('9:16')}
              >
                <Smartphone size={17} />
                9:16
              </button>

              <button
                className={ratio === '16:9' ? 'active' : ''}
                onClick={() => setRatio('16:9')}
              >
                <Monitor size={17} />
                16:9
              </button>

              <button
                className={ratio === '1:1' ? 'active' : ''}
                onClick={() => setRatio('1:1')}
              >
                <Square size={17} />
                1:1
              </button>

            </div>
          </div>

          <button
            className="editor-reset-btn"
            onClick={resetSettings}
          >
            <RotateCcw size={16} />
            Reset Settings
          </button>

          <button
            className="editor-remove-btn"
            disabled={!videoURL}
            onClick={removeVideo}
          >
            <Trash2 size={16} />
            Remove Video
          </button>

        </aside>

      </div>

      {/* TIMELINE */}

      <section className="editor-timeline">

        <div className="editor-timeline-header">

          <div>
            <h3>Timeline</h3>
            <p>Arrange your media and clips</p>
          </div>

          <button
            onClick={() => fileInputRef.current?.click()}
          >
            <Plus size={16} />
            Add Media
          </button>

        </div>

        <div className="editor-timeline-ruler">
          <span>00:00</span>
          <span>00:05</span>
          <span>00:10</span>
          <span>00:15</span>
          <span>00:20</span>
          <span>00:25</span>
        </div>

        <div className="editor-track">

          <div className="editor-track-label">
            <Film size={16} />
            VIDEO 1
          </div>

          <div className="editor-track-content">

            {videoURL ? (
              <div
                className="editor-video-clip"
                style={{
                  width: `${Math.max(
                    10,
                    Math.min(100, duration / 30 * 100)
                  )}%`
                }}
              >
                {videoName}
              </div>
            ) : (
              <div className="editor-track-empty">
                Import a video to add it to the timeline.
              </div>
            )}

          </div>

        </div>

        <div className="editor-track">

          <div className="editor-track-label">
            <Volume2 size={16} />
            AUDIO 1
          </div>

          <div className="editor-track-content">
            <div className="editor-track-empty">
              Audio track
            </div>
          </div>

        </div>

      </section>

      {message && (
        <div className="editor-message">
          {message}

          <button onClick={() => setMessage('')}>
            ×
          </button>
        </div>
      )}

    </div>
  );
}
