import { useEffect, useRef } from "react";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260601_110537_3a579fa0-7bbc-4d94-9d25-0e816c7840f5.mp4";

export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const previousXRef = useRef(0);
  const targetTimeRef = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const enableMobilePlayback = () => {
      if (window.innerWidth < 1024) {
        video.autoplay = true;
        video.muted = true;
        void video.play().catch(() => {});
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024 || !video.duration) return;

      const delta = e.clientX - previousXRef.current;
      previousXRef.current = e.clientX;

      targetTimeRef.current +=
        (delta / window.innerWidth) * 0.8 * video.duration;
      targetTimeRef.current = Math.max(
        0,
        Math.min(targetTimeRef.current, video.duration),
      );
      video.currentTime = targetTimeRef.current;
    };

    const handleSeeked = () => {
      targetTimeRef.current = video.currentTime;
    };

    const handleLoadedMetadata = () => {
      if (window.innerWidth >= 1024) {
        video.pause();
        targetTimeRef.current = 0;
        previousXRef.current = 0;
      } else {
        enableMobilePlayback();
      }
    };

    const handleResize = () => {
      if (window.innerWidth < 1024) {
        enableMobilePlayback();
      } else {
        video.autoplay = false;
        video.pause();
      }
    };

    enableMobilePlayback();
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
    video.addEventListener("seeked", handleSeeked);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      video.removeEventListener("seeked", handleSeeked);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, []);

  return (
    <div className="order-last lg:order-none relative lg:absolute lg:inset-0 lg:z-0 overflow-hidden pointer-events-none w-full aspect-square md:aspect-video lg:aspect-auto lg:h-full bg-neutral-50 lg:bg-transparent">
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-right lg:object-right-bottom"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>
    </div>
  );
}
