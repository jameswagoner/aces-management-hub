import { useRef, useEffect } from "react";
import videojs from "video.js";
import Player from "video.js/dist/types/player";
import "video.js/dist/video-js.css";
import "./video-player-theme.css";

// Import quality plugins
import "videojs-contrib-quality-levels";
import "videojs-hls-quality-selector";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  className?: string;
}

const VideoPlayer = ({ src, poster, className = "" }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Player | null>(null);

  useEffect(() => {
    // Make sure Video.js player is only initialized once
    if (!playerRef.current && videoRef.current) {
      const videoElement = document.createElement("video-js");
      videoElement.classList.add("vjs-big-play-centered", "vjs-themed");
      videoRef.current.appendChild(videoElement);

      const player = (playerRef.current = videojs(videoElement, {
        autoplay: false,
        controls: true,
        responsive: true,
        fluid: true,
        playbackRates: [0.5, 1, 1.25, 1.5, 2],
        poster: poster,
        sources: [
          {
            src: src,
            type: src.includes(".m3u8") ? "application/x-mpegURL" : "video/mp4",
          },
        ],
        html5: {
          vhs: {
            overrideNative: true,
          },
          nativeVideoTracks: false,
          nativeAudioTracks: false,
          nativeTextTracks: false,
        },
      }));

      // Initialize HLS quality selector if the source is HLS
      if (src.includes(".m3u8")) {
        // @ts-ignore - Plugin types not included
        player.hlsQualitySelector({
          displayCurrentQuality: true,
        });
      }

      player.ready(() => {
        console.log("Video.js player is ready");
      });
    }
  }, [src, poster]);

  // Dispose the Video.js player when the component unmounts
  useEffect(() => {
    const player = playerRef.current;

    return () => {
      if (player && !player.isDisposed()) {
        player.dispose();
        playerRef.current = null;
      }
    };
  }, []);

  // Update source when it changes
  useEffect(() => {
    const player = playerRef.current;
    if (player) {
      player.src({
        src: src,
        type: src.includes(".m3u8") ? "application/x-mpegURL" : "video/mp4",
      });
      if (poster) {
        player.poster(poster);
      }
    }
  }, [src, poster]);

  return (
    <div data-vjs-player className={className}>
      <div ref={videoRef} className="w-full aspect-video rounded-lg overflow-hidden" />
    </div>
  );
};

export default VideoPlayer;
