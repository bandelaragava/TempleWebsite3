import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music, Wind, Zap } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import './Meditation.css';
import meditationBg from '../assets/meditation_bg.png';

const Meditation = () => {
  const { siteContent } = useSite();
  const tracks = siteContent.playlist || [];
  
  const [activeIdx, setActiveIdx]   = useState(0);
  const [isPlaying, setIsPlaying]   = useState(false);
  const [progress, setProgress]     = useState(0);
  const [currentTimeStr, setCurrentTimeStr] = useState('00:00');
  const [durationStr, setDurationStr] = useState('00:00');
  const [volume, setVolume]         = useState(80);
  const [muted, setMuted]           = useState(false);
  const [featureMsg, setFeatureMsg] = useState('');

  const audioRef = useRef(null);

  const activeTrack = tracks[activeIdx] || tracks[0];
  const audioSrc = activeTrack?.src || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, activeIdx, audioSrc]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume / 100;
    }
  }, [volume, muted]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
        setCurrentTimeStr(formatTime(current));
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      const duration = audioRef.current.duration;
      if (duration && !isNaN(duration) && duration !== Infinity) {
        setDurationStr(formatTime(duration));
      } else {
        setDurationStr(activeTrack?.duration || '00:00');
      }
    }
  };

  const handleEnded = () => {
    skipForward();
  };

  const formatTime = (time) => {
    if (isNaN(time) || !isFinite(time)) return '00:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const skipBack = () => {
    setActiveIdx(i => (i === 0 ? tracks.length - 1 : i - 1));
    setProgress(0);
    setIsPlaying(true);
  };

  const skipForward = () => {
    setActiveIdx(i => (i === tracks.length - 1 ? 0 : i + 1));
    setProgress(0);
    setIsPlaying(true);
  };

  const handleProgressChange = (e) => {
    const newProgress = e.target.value;
    setProgress(newProgress);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
    }
  };

  const showFeature = (msg) => {
    setFeatureMsg(msg);
    setTimeout(() => setFeatureMsg(''), 3000);
  };

  return (
    <div className="meditation-page">
      <div
        className="med-hero"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(${meditationBg})` }}
      >
        <div className="container text-center">
          <h1 className="gold-text fade-in">Dhyana <span className="white-text">Sanctuary</span></h1>
          <p className="fade-in">Find inner peace through the rhythmic chants and healing frequencies of Lord Shiva</p>
        </div>
      </div>

      <section className="section-padding container">
        <div className="player-layout">
          {/* Track list */}
          <div className="track-list glass-morphism">
            <h3>Spiritual Playlist</h3>
            <div className="tracks">
              {tracks.map((track, idx) => (
                <div
                  key={track.id}
                  className={`track-item ${activeIdx === idx ? 'active' : ''}`}
                  onClick={() => { setActiveIdx(idx); setProgress(0); setIsPlaying(true); }}
                >
                  <div className="track-icon">
                    {activeIdx === idx && isPlaying ? <Zap size={16} className="pulse-icon" /> : <Music size={16} />}
                  </div>
                  <div className="track-details">
                    <span className="t-title">{track.title}</span>
                    <span className="t-artist">{track.artist} • {track.type || 'Spiritual'}</span>
                  </div>
                  <span className="t-duration">{activeIdx === idx && durationStr !== '00:00' ? durationStr : track.duration}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Player */}
          <div className="main-player glass-morphism">
            <audio
              ref={audioRef}
              src={audioSrc}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={handleEnded}
            />

            <div className="now-playing">
              <div className={`disc ${isPlaying ? 'spin' : ''}`}>
                <div className="disc-inner">ॐ</div>
              </div>
              <h2>{activeTrack?.title || 'No Track Selected'}</h2>
              <p>{activeTrack?.artist || 'Mahadev Mandir'}</p>
            </div>

            <div className="progress-container">
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleProgressChange}
                className="progress-slider"
                style={{ backgroundSize: `${progress}% 100%` }}
              />
              <div className="time-info">
                <span>{currentTimeStr}</span>
                <span>{durationStr}</span>
              </div>
            </div>

            <div className="player-controls">
              <button className="p-btn" onClick={skipBack} title="Previous track">
                <SkipBack size={24} />
              </button>
              <button className="p-btn main" onClick={() => setIsPlaying(v => !v)}>
                {isPlaying ? <Pause size={32} /> : <Play size={32} fill="currentColor" />}
              </button>
              <button className="p-btn" onClick={skipForward} title="Next track">
                <SkipForward size={24} />
              </button>
            </div>

            {/* Volume control */}
            <div className="volume-control">
              <button className="p-btn-sm" onClick={() => setMuted(v => !v)} title={muted ? 'Unmute' : 'Mute'}>
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <div className="vol-bar-wrap">
                <input
                  type="range" min="0" max="100"
                  value={muted ? 0 : volume}
                  className="med-vol-slider"
                  onChange={e => { setVolume(e.target.value); setMuted(false); }}
                  style={{ backgroundSize: `${muted ? 0 : volume}% 100%` }}
                />
              </div>
              <span className="vol-pct">{muted ? 0 : volume}%</span>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        {featureMsg && (
          <div className="med-feature-toast glass-morphism">
            <Zap size={16} className="gold" /> {featureMsg}
          </div>
        )}

        <div className="med-features mt-50">
          <div className="grid">
            <div className="m-feat-card glass-morphism"
              onClick={() => showFeature('Loading Sleep Meditation module… coming soon!')}>
              <Wind className="m-icon" />
              <h4>Sleep Meditation</h4>
              <p>Calm your mind with deep relaxation audio for better sleep.</p>
            </div>
            <div className="m-feat-card glass-morphism"
              onClick={() => showFeature('Loading Healing Frequencies (432Hz & 528Hz)… coming soon!')}>
              <Zap className="m-icon gold" />
              <h4>Healing Frequencies</h4>
              <p>432Hz and 528Hz sounds for DNA repair and stress relief.</p>
            </div>
            <div className="m-feat-card glass-morphism"
              onClick={() => showFeature('Loading Temple Ambience sounds… coming soon!')}>
              <Music className="m-icon blue" />
              <h4>Temple Ambience</h4>
              <p>Live sounds from the temple to make you feel present.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Meditation;
