import { useState } from "react";
import { BUSINESS } from "../config/business";
import { Icon } from "./Icon";

/** YouTube's player is only downloaded once someone presses play. */
export const VideoPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const frameClass = "d-block w-100 border-0 rounded-4 overflow-hidden shadow tw:aspect-video";

  return isPlaying ? (
    <iframe
      className={frameClass}
      src={`https://www.youtube-nocookie.com/embed/${BUSINESS.videoId}?autoplay=1&rel=0`}
      title="Beds 4 Less store video"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  ) : (
    <button type="button" className={`${frameClass} position-relative p-0 tw:group`} onClick={() => setIsPlaying(true)}>
      <img
        src="/images/video-cover.webp"
        alt=""
        width="984"
        height="553"
        fetchPriority="high"
        className="w-100 h-100 object-fit-cover"
      />
      <span className="visually-hidden">Play store video</span>
      <span className="position-absolute top-50 start-50 translate-middle rounded-circle d-flex align-items-center justify-content-center tw:size-16 tw:bg-white/90 tw:text-bronze tw:transition-transform tw:group-hover:scale-110 tw:motion-reduce:transition-none">
        <Icon name="play" className="tw:size-9" />
      </span>
      <span className="position-absolute bg-white rounded px-2 py-1 small tw:left-3 tw:top-3">Up to 80% Off Retail</span>
    </button>
  );
};
