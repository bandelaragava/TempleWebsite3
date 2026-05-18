export const getEmbedUrl = (url) => {
  if (!url) return '';
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.hostname.includes('youtube.com') || parsedUrl.hostname.includes('youtu.be')) {
      let videoId = '';
      
      if (parsedUrl.pathname.includes('/embed/')) {
        return url; // Already an embed URL, return as is (preserves playlists, etc.)
      }
      
      if (parsedUrl.hostname.includes('youtu.be')) {
        videoId = parsedUrl.pathname.slice(1);
      } else if (parsedUrl.pathname.includes('/watch')) {
        videoId = parsedUrl.searchParams.get('v');
      } else if (parsedUrl.pathname.includes('/live/')) {
        videoId = parsedUrl.pathname.split('/live/')[1];
      }
      
      if (videoId) {
        videoId = videoId.split('?')[0].split('&')[0];
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }
  } catch (e) {
    // If it's not a valid URL (e.g. just a string or missing protocol), return it as is
  }
  return url;
};
