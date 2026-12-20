
import React, { useState } from 'react';
import {
  Video,
  Image,
  Mic,
  Sparkles,
  Upload,
  WandSparkles,
  Play,
  Download,
  Settings,
  Clock,
  Film,
  Volume2,
  RefreshCw,
  ChevronDown,
  Plus,
  X,
  CheckCircle
} from 'lucide-react';

export default function AIStudio() {
  const [activeTab, setActiveTab] = useState('video');
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Cinematic');
  const [duration, setDuration] = useState('10 seconds');
  const [ratio, setRatio] = useState('9:16');
  const [voice, setVoice] = useState('Natural Male');
  const [language, setLanguage] = useState('Hindi');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const tools = [
    {
      id: 'video',
      name: 'AI Video',
      description: 'Create videos from text prompts',
      icon: Video,
      color: '#7865ff'
    },
    {
      id: 'image',
      name: 'AI Photo',
      description: 'Generate beautiful AI images',
      icon: Image,
      color: '#ec69bc'
    },
    {
      id: 'voice',
      name: 'AI Voice',
      description: 'Create natural AI voiceovers',
      icon: Mic,
      color: '#20c9c2'
    }
  ];

  const handleGenerate = () => {
    if (!prompt.trim()) {
      setMessage('Please enter your prompt first.');
      return;
    }

    setLoading(true);
    setMessage(
      'Your prompt is ready. Connect an AI generation API to create the actual result.'
    );

    setLoading(false);
  };

  const clearPrompt = () => {
    setPrompt('');
    setMessage('');
  };

  const ActiveIcon =
    activeTab === 'video'
      ? Video
      : activeTab === 'image'
      ? Image
      : Mic;

  return (
    <div className="ai-studio">

      {/* HEADER */}
      <div className="ai-studio-header">
        <div>
          <div className="ai-studio-label">
            <Sparkles size={16} />
            KALP AI CREATIVE STUDIO
          </div>

          <h1>AI Creation Studio</h1>

          <p>
            Turn your imagination into videos, photos and voices.
          </p>
        </div>

        <div className="ai-studio-status">
          <span className="status-dot"></span>
          Creative Workspace
        </div>
      </div>

      {/* TOOL SELECTION */}
      <div className="ai-studio-tools">

        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <button
              key={tool.id}
              className={`ai-tool-card ${
                activeTab === tool.id ? 'active' : ''
              }`}
              onClick={() => {
                setActiveTab(tool.id);
                setMessage('');
              }}
            >
              <div
                className="ai-tool-icon"
                style={{
                  backgroundColor: `${tool.color}22`,
                  color: tool.color
                }}
              >
                <Icon size={25} />
              </div>

              <div className="ai-tool-info">
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
              </div>

              <span className="ai-tool-arrow">→</span>
            </button>
          );
        })}

      </div>

      {/* GENERATOR WORKSPACE */}
      <div className="ai-generator-layout">

        <div className="ai-generator-panel">

          <div className="ai-generator-title">
            <div className="ai-generator-heading-icon">
              <ActiveIcon size={22} />
            </div>

            <div>
              <h2>
                {activeTab === 'video'
                  ? 'AI Video Generator'
                  : activeTab === 'image'
                  ? 'AI Photo Generator'
                  : 'AI Voice Generator'}
              </h2>

              <p>
                {activeTab === 'video'
                  ? 'Describe the video you want to create.'
                  : activeTab === 'image'
                  ? 'Describe the image you imagine.'
                  : 'Write your script and choose a voice.'}
              </p>
            </div>
          </div>

          {/* PROMPT */}
          <div className="ai-field">

            <div className="ai-field-heading">
              <label>
                {activeTab === 'voice'
                  ? 'Your Script'
                  : 'Describe Your Creation'}
              </label>

              <span>{prompt.length} characters</span>
            </div>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                activeTab === 'video'
                  ? 'Example: A beautiful cinematic journey through the mountains at sunset...'
                  : activeTab === 'image'
                  ? 'Example: A majestic mountain with golden sunlight and beautiful clouds...'
                  : 'Write your Hindi or English voiceover script here...'
              }
              rows={7}
            />

            <div className="ai-prompt-footer">
              <span>
                <Sparkles size={14} />
                AI Prompt
              </span>

              <button onClick={clearPrompt}>
                <X size={14} />
                Clear
              </button>
            </div>

          </div>

          {/* VIDEO SETTINGS */}
          {activeTab === 'video' && (
            <>
              <div className="ai-settings-grid">

                <div className="ai-field">
                  <label>Video Style</label>

                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                  >
                    <option>Cinematic</option>
                    <option>Realistic</option>
                    <option>Anime</option>
                    <option>3D Animation</option>
                    <option>Documentary</option>
                    <option>Fantasy</option>
                  </select>
                </div>

                <div className="ai-field">
                  <label>Video Duration</label>

                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                  >
                    <option>5 seconds</option>
                    <option>10 seconds</option>
                    <option>15 seconds</option>
                    <option>30 seconds</option>
                  </select>
                </div>

                <div className="ai-field">
                  <label>Aspect Ratio</label>

                  <select
                    value={ratio}
                    onChange={(e) => setRatio(e.target.value)}
                  >
                    <option>9:16</option>
                    <option>16:9</option>
                    <option>1:1</option>
                  </select>
                </div>

              </div>
            </>
          )}

          {/* IMAGE SETTINGS */}
          {activeTab === 'image' && (
            <div className="ai-settings-grid">

              <div className="ai-field">
                <label>Image Style</label>

                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                >
                  <option>Cinematic</option>
                  <option>Photorealistic</option>
                  <option>Anime</option>
                  <option>3D Render</option>
                  <option>Digital Art</option>
                  <option>Fantasy</option>
                </select>
              </div>

              <div className="ai-field">
                <label>Image Ratio</label>

                <select
                  value={ratio}
                  onChange={(e) => setRatio(e.target.value)}
                >
                  <option>9:16</option>
                  <option>16:9</option>
                  <option>1:1</option>
                </select>
              </div>

            </div>
          )}

          {/* VOICE SETTINGS */}
          {activeTab === 'voice' && (
            <div className="ai-settings-grid">

              <div className="ai-field">
                <label>Voice Type</label>

                <select
                  value={voice}
                  onChange={(e) => setVoice(e.target.value)}
                >
                  <option>Natural Male</option>
                  <option>Natural Female</option>
                  <option>Deep Male</option>
                  <option>Soft Female</option>
                  <option>Storytelling</option>
                  <option>News Presenter</option>
                </select>
              </div>

              <div className="ai-field">
                <label>Language</label>

                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option>Hindi</option>
                  <option>English</option>
                  <option>Punjabi</option>
                  <option>Bengali</option>
                  <option>Marathi</option>
                  <option>Tamil</option>
                </select>
              </div>

            </div>
          )}

          {/* GENERATE BUTTON */}
          <button
            className="ai-generate-button"
            onClick={handleGenerate}
            disabled={loading}
          >
            <WandSparkles size={19} />

            {loading
              ? 'Preparing...'
              : activeTab === 'video'
              ? 'Generate AI Video'
              : activeTab === 'image'
              ? 'Generate AI Photo'
              : 'Generate AI Voice'}

            <Sparkles size={17} />
          </button>

          {message && (
            <div className="ai-message">
              {message}
            </div>
          )}

          <p className="ai-generator-note">
            <CheckCircle size={14} />
            Your creative settings are ready.
          </p>

        </div>

        {/* PREVIEW PANEL */}
        <div className="ai-preview-panel">

          <div className="ai-preview-header">
            <h3>Preview Workspace</h3>

            <span>PREVIEW</span>
          </div>

          <div className="ai-preview-screen">

            <div className="ai-preview-content">

              <div className="ai-preview-main-icon">
                <ActiveIcon size={42} />
              </div>

              <h3>
                Your Creation Starts Here
              </h3>

              <p>
                Enter your prompt and prepare your AI creation.
              </p>

              <div className="ai-preview-placeholder">
                <Sparkles size={16} />
                AI Preview Area
              </div>

            </div>

          </div>

          <div className="ai-preview-bottom">

            <div>
              <span className="preview-label">PROJECT TYPE</span>
              <strong>
                {activeTab === 'video'
                  ? 'AI Video'
                  : activeTab === 'image'
                  ? 'AI Photo'
                  : 'AI Voice'}
              </strong>
            </div>

            <div>
              <span className="preview-label">STATUS</span>
              <strong>Waiting for generation</strong>
            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM INFORMATION */}
      <div className="ai-studio-footer">

        <div>
          <Sparkles size={20} />
          <div>
            <strong>Powered by KALP AI</strong>
            <p>Your imagination, your creation.</p>
          </div>
        </div>

        <span>Creative Studio</span>

      </div>

    </div>
  );
}
