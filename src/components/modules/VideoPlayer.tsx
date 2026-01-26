import { useRef, useEffect, useCallback } from "react";
import videojs from "video.js";
import Player from "video.js/dist/types/player";
import "video.js/dist/video-js.css";
import "./video-player-theme.css";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  className?: string;
}

const VideoPlayer = ({ src, poster, className = "" }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Player | null>(null);

  const addQualitySelector = useCallback((player: Player) => {
    const MenuButton = videojs.getComponent("MenuButton") as any;
    const MenuItem = videojs.getComponent("MenuItem") as any;

    let representations: any[] = [];
    let currentQuality = "auto";

    const getRepresentations = () => {
      try {
        // @ts-ignore - VHS API
        const tech = player.tech({ IWillNotUseThisInPlugins: true });
        // @ts-ignore
        const vhs = tech?.vhs;
        if (vhs?.representations) {
          return vhs.representations() || [];
        }
      } catch (e) {
        console.log("VHS not ready yet");
      }
      return [];
    };

    class QualityMenuItem extends MenuItem {
      quality: any;
      
      constructor(p: Player, options: any) {
        super(p, { ...options, selectable: true, multiSelectable: false });
        this.quality = options.quality;
        this.selected(options.selected || false);
      }

      handleClick() {
        currentQuality = this.quality;
        const reps = getRepresentations();
        
        if (this.quality === "auto") {
          reps.forEach((rep: any) => rep.enabled(true));
        } else {
          reps.forEach((rep: any) => {
            rep.enabled(rep.height === this.quality);
          });
        }
        
        // Update all menu items
        (this as any).parentComponent_.children().forEach((item: any) => {
          item.selected(item === this);
        });
      }
    }

    class QualityMenuButton extends MenuButton {
      items: any[] = [];

      constructor(p: Player, options: any) {
        super(p, options);
        this.controlText("Quality");
        this.addClass("vjs-quality-selector");
      }

      createItems() {
        representations = getRepresentations();
        const items: any[] = [];
        
        // Auto option
        items.push(new QualityMenuItem(this.player_, { 
          label: "Auto", 
          quality: "auto", 
          selected: currentQuality === "auto" 
        }));
        
        // Sort by height descending and add quality options
        const uniqueHeights = [...new Set(representations.map((r: any) => r.height))].sort((a, b) => b - a);
        
        uniqueHeights.forEach((height) => {
          items.push(new QualityMenuItem(this.player_, { 
            label: `${height}p`, 
            quality: height,
            selected: currentQuality === height
          }));
        });

        this.items = items;
        return items;
      }

      buildCSSClass() {
        return `vjs-quality-selector ${super.buildCSSClass()}`;
      }
    }

    // Register component once
    if (!(videojs.getComponent("QualityMenuButton"))) {
      (videojs as any).registerComponent("QualityMenuButton", QualityMenuButton);
    }

    // Add quality button immediately - it will populate items dynamically when clicked
    const controlBar = player.getChild("controlBar");
    if (controlBar && !controlBar.getChild("QualityMenuButton")) {
      controlBar.addChild("QualityMenuButton", {}, 7);
    }
  }, []);

  useEffect(() => {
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
      }));

      player.ready(() => {
        if (src.includes(".m3u8")) {
          // Small delay to ensure control bar is initialized
          setTimeout(() => addQualitySelector(player), 100);
        }
      });
    }
  }, [src, poster, addQualitySelector]);

  useEffect(() => {
    const player = playerRef.current;
    return () => {
      if (player && !player.isDisposed()) {
        player.dispose();
        playerRef.current = null;
      }
    };
  }, []);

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
