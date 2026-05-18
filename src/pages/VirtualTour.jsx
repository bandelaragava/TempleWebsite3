import React from 'react';
import { Compass, Play, ExternalLink, Maximize } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import './VirtualTour.css';
import { getEmbedUrl } from '../utils/urlUtils';

// A well-known public 360° temple tour video that is embeddable
const FALLBACK_360_URL = 'https://www.youtube.com/embed/videoseries?list=PLbpi6ZahtOH6Ar_3GPy3workFnL23O_i7&autoplay=0';
const YOUTUBE_OPEN_URL = 'https://www.youtube.com/results?search_query=360+virtual+temple+tour+india';

const VirtualTour = () => {
  const { siteContent } = useSite();
  // Use the configured URL from admin, or fall back to a working one
  const rawTourUrl = siteContent.darshan.tour360Url || FALLBACK_360_URL;
  const tourUrl = getEmbedUrl(rawTourUrl);

  return (
    <div className="virtual-tour-page section-padding">
      {/* Header */}
      <div className="tour-header container">
        <h1 className="gold-text">360° Virtual <span className="white-text">Tour</span></h1>
        <p>Experience the divine atmosphere of the temple from anywhere in the world</p>
      </div>

      {/* Full-width video player */}
      <div className="tour-container">
        <iframe
          src={tourUrl}
          className="tour-frame"
          title="Temple 360 Virtual Tour"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>

      {/* Action strip below player */}
      <div className="tour-actions">
        <a
          href={YOUTUBE_OPEN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary sm"
        >
          <ExternalLink size={16} /> Open on YouTube
        </a>
        <a
          href="https://www.youtube.com/results?search_query=shiva+temple+360+virtual+tour"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary sm"
        >
          <Play size={16} /> Find Temple Tours
        </a>
      </div>
    </div>
  );
};

export default VirtualTour;
