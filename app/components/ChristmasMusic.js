"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Volume2, VolumeX } from "lucide-react";
import styles from "./ChristmasMusic.module.css";

const PREFERENCE_KEY = "maya-christmas-music-muted";

export default function ChristmasMusic() {
  const audioRef = useRef(null);
  const wantsMusicRef = useRef(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const pathname = usePathname();
  const isPrivatePage =
    pathname?.startsWith("/partner-portal") ||
    pathname?.startsWith("/admin-s3cr3t-p4n3l-8891");

  useEffect(() => {
    if (isPrivatePage) return;
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.22;
    try {
      wantsMusicRef.current = localStorage.getItem(PREFERENCE_KEY) !== "true";
    } catch {
      // # Storage may be unavailable in private/restricted browsers. The
      // # control still works; its preference then lasts only until reload.
    }

    const tryPlay = () => {
      if (wantsMusicRef.current && !document.hidden && audio.paused) {
        // # Autoplay may be rejected until a trusted click/tap/key press.
        // # Keep the control in its truthful paused state when that happens.
        audio.play().catch(() => {});
      }
    };
    const onInteraction = (event) => {
      // # The music button owns its own action. Skipping it here avoids a
      // # pointerdown starting music immediately before its click mutes it.
      if (
        event.target instanceof Element &&
        event.target.closest("[data-christmas-music]")
      )
        return;
      if (event.isTrusted) tryPlay();
    };
    const onVisibilityChange = () => {
      if (document.hidden) audio.pause();
      else tryPlay();
    };

    tryPlay();
    document.addEventListener("pointerdown", onInteraction);
    document.addEventListener("keydown", onInteraction);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      audio.pause();
      document.removeEventListener("pointerdown", onInteraction);
      document.removeEventListener("keydown", onInteraction);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isPrivatePage]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const shouldPlay = audio.paused;
    wantsMusicRef.current = shouldPlay;
    try {
      localStorage.setItem(PREFERENCE_KEY, String(!shouldPlay));
    } catch {
      // # Playback must remain usable even when browser storage is blocked.
    }
    if (shouldPlay) audio.play().catch(() => setIsPlaying(false));
    else audio.pause();
  };

  if (isPrivatePage) return null;

  return (
    <>
      {/* # A layout-level audio element survives storefront route navigation.
          Load the local file only when playback is requested. */}
      <audio
        ref={audioRef}
        src="/leberch-christmas-440431.mp3"
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
      />
      {/* # Browser extensions add jf-ext-button-ct before React hydrates.
          Scope the attribute-warning escape hatch to this affected control. */}
      <button
        suppressHydrationWarning
        type="button"
        data-christmas-music
        className={styles.control}
        onClick={toggleMusic}
        aria-label={isPlaying ? "Mute Christmas music" : "Play Christmas music"}
        aria-pressed={isPlaying}
        title={isPlaying ? "Mute Christmas music" : "Play Christmas music"}
      >
        {isPlaying ? (
          <Volume2 size={19} aria-hidden="true" />
        ) : (
          <VolumeX size={19} aria-hidden="true" />
        )}
        <span>Christmas music</span>
        <span className={styles.status}>{isPlaying ? "On" : "Off"}</span>
      </button>
    </>
  );
}
