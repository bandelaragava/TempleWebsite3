import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Maximize, Minimize, Settings, Volume2, Camera, Info, Users, CheckCircle, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import './LiveDarshan.css';
import heroBg from '../assets/hero_bg.png';
import { getEmbedUrl } from '../utils/urlUtils';


/* tiny inline toast */
const Toast = ({ msg, onClose }) => (
  <div className="ld-toast">
    <CheckCircle size={16} />
    <span>{msg}</span>
    <button onClick={onClose}><X size={13} /></button>
  </div>
);

const LiveDarshan = () => {
  const { siteContent } = useSite();
  const cameras = siteContent?.darshan?.cameras || [];
  const [activeCam, setActiveCam]   = useState(1);
  const [isPlaying, setIsPlaying]   = useState(true);
  const [volume, setVolume]         = useState(70);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [toast, setToast]           = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const activeCameraObj = cameras.find(c => c.id === activeCam) || cameras[0];
  const rawUrl = activeCameraObj?.url || siteContent.darshan.liveStreamUrl;
  const streamUrl = getEmbedUrl(rawUrl);
  const isEmbed = streamUrl?.includes('embed') || streamUrl?.includes('youtube.com');

  return (
    <div className="live-darshan-page section-padding">
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}

      <div className="container">
        <div className="section-header text-center">
          <h1 className="gold-text">Live <span className="white-text">Darshan</span></h1>
          <p>Connect with the divine presence of Lord Shiva in real-time</p>
        </div>

        <div className={`player-container glass-morphism ${isFullscreen ? 'ld-fullscreen' : ''}`}>
          <div className="video-player">
            <div className="video-overlay">
              <div className="live-tag"><span className="dot"></span> {isPlaying ? 'LIVE' : 'PAUSED'}</div>
              <div className="viewer-count"><Users size={16} /> 12,450 Devotees</div>
              <div className="camera-label">
                <Camera size={16} /> {cameras.find(c => c.id === activeCam)?.name || cameras[0]?.name || 'Loading...'}
              </div>
            </div>

            {isEmbed ? (
              <iframe 
                src={`${streamUrl}${streamUrl.includes('?') ? '&' : '?'}autoplay=1&mute=0`}
                className="live-feed"
                title="Temple Live Stream"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <img src={heroBg} alt="Live Stream" className="live-feed" />
            )}

            <div className="player-controls">
              <div className="control-left" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <button className="control-btn" title={isPlaying ? 'Pause' : 'Play'}
                  onClick={() => { setIsPlaying(v => !v); notify(isPlaying ? 'Stream paused' : 'Stream resumed'); }}>
                  {isPlaying ? <Pause size={20} /> : <Play size={20} fill="white" />}
                </button>

                {/* Volume */}
                <div className="ld-vol-wrap">
                  <Volume2 size={18} />
                  <input
                    type="range" min="0" max="100" value={volume}
                    className="ld-vol-slider"
                    onChange={e => setVolume(e.target.value)}
                    title={`Volume: ${volume}%`}
                  />
                  <span className="ld-vol-label">{volume}%</span>
                </div>
              </div>

              <div className="control-right" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {/* Settings toggle */}
                <button className={`control-btn ${showSettings ? 'active' : ''}`} title="Settings"
                  onClick={() => setShowSettings(v => !v)}>
                  <Settings size={20} />
                </button>
                {/* Fullscreen */}
                <button className="control-btn" title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                  onClick={() => { setIsFullscreen(v => !v); notify(isFullscreen ? 'Exited fullscreen' : 'Fullscreen enabled'); }}>
                  {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
                </button>
              </div>
            </div>

            {/* Settings panel */}
            {showSettings && (
              <div className="ld-settings-panel glass-morphism">
                <p><strong>Stream Quality</strong></p>
                {['Auto (HD)', '1080p', '720p', '480p'].map(q => (
                  <button key={q} className="ld-quality-btn"
                    onClick={() => { notify(`Quality set to ${q}`); setShowSettings(false); }}>
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="camera-switcher">
            <h3>Multi-Camera View</h3>
            <div className="cam-list">
              {cameras.map(cam => (
                <button
                  key={cam.id}
                  className={`cam-btn ${activeCam === cam.id ? 'active' : ''}`}
                  onClick={() => setActiveCam(cam.id)}
                >
                  <div className="cam-preview" style={{position: 'relative', overflow: 'hidden', backgroundColor: '#000'}}>
                    {getEmbedUrl(cam.url || siteContent.darshan.liveStreamUrl) && (
                      <iframe 
                        src={`${getEmbedUrl(cam.url || siteContent.darshan.liveStreamUrl)}?autoplay=1&mute=1&controls=0&modestbranding=1`}
                        style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '150%', height: '150%', pointerEvents: 'none', border: 'none'}}
                        title={`Camera ${cam.id}`}
                      />
                    )}
                    <div style={{position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.2)', zIndex: 1}}></div>
                    <span className="cam-id" style={{position: 'absolute', bottom: '6px', left: '8px', zIndex: 2}}>CAM 0{cam.id}</span>
                  </div>
                  <div className="cam-info">
                    <span className="cam-name">{cam.name}</span>
                    <span className="cam-loc">{cam.location}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="darshan-features mt-50">
          <div className="grid">
            <div className="feature-card glass-morphism">
              <h3>360° Temple Tour</h3>
              <p>Experience the temple architecture in immersive 360-degree view.</p>
              <Link to="/virtual-tour" className="btn-secondary sm mt-15">Explore Tour</Link>
            </div>
            <div className="feature-card glass-morphism">
              <h3>Virtual Aarti</h3>
              <p>Participate in the evening aarti virtually with interactive lamp lighting.</p>
              <button className="btn-secondary sm mt-15"
                onClick={() => notify('Virtual Aarti begins at 7:00 PM IST. Please join us then!')}>
                Join Aarti
              </button>
            </div>
            <div className="feature-card glass-morphism">
              <h3>VR Experience</h3>
              <p>Connect your VR headset for a truly immersive spiritual journey.</p>
              <button className="btn-secondary sm mt-15"
                onClick={() => notify('VR mode is being optimized for your device.')}>
                Launch VR
              </button>
            </div>
          </div>
        </div>

        <div className="darshan-info-box glass-morphism mt-50">
          <div className="info-content">
            <Info className="info-icon" />
            <div>
              <h4>Important Note</h4>
              <p>Live Darshan is available during temple hours ({siteContent.darshan.morningDarshan} & {siteContent.darshan.eveningDarshan}). During special festivals, the stream remains active for 24 hours. Please maintain a spiritual atmosphere while viewing.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveDarshan;
