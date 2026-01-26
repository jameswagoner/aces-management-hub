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
    // @ts-ignore - VHS qualityLevels API
    const qualityLevels = player.qualityLevels?.();
    if (!qualityLevels) return;

    const MenuButton = videojs.getComponent("MenuButton") as any;
    const MenuItem = videojs.getComponent("MenuItem") as any;

    class QualityMenuItem extends MenuItem {
      qualityLevel: any;
      
      constructor(p: Player, options: any) {
        super(p, { ...options, selectable: true, multiSelectable: false });
        this.qualityLevel = options.qualityLevel;
      }

      handleClick() {
        for (let i = 0; i < qualityLevels.length; i++) {
          qualityLevels[i].enabled = this.qualityLevel === "auto" || qualityLevels[i] === this.qualityLevel;
        }
        (this as any).parentComponent_.children().forEach((item: any) => {
          item.selected(item === this);
        });
      }
    }

    class QualityMenuButton extends MenuButton {
      constructor(p: Player, options: any) {
        super(p, options);
        this.controlText("Quality");
        this.addClass("vjs-quality-selector");
        qualityLevels.on("addqualitylevel", () => this.update());
      }

      createItems() {
        const items: any[] = [
          new QualityMenuItem(this.player_, { label: "Auto", qualityLevel: "auto", selected: true }),
        ];
        
        const levels = Array.from(qualityLevels).sort((a: any, b: any) => b.height - a.height);
        levels.forEach((level: any) => {
          items.push(new QualityMenuItem(this.player_, { label: `${level.height}p`, qualityLevel: level }));
        });
        return items;
      }

      buildCSSClass() {
        return `vjs-quality-selector ${super.buildCSSClass()}`;
      }
    }

    (videojs as any).registerComponent("QualityMenuButton", QualityMenuButton);
    player.getChild("controlBar")?.addChild("QualityMenuButton", {}, 7);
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
          addQualitySelector(player);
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
