import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";
import axios from "axios";

const PlayerContext = createContext(null);
export const usePlayer = () => useContext(PlayerContext);

export const PlayerProvider = ({ children }) => {
  const audioRef = useRef(null);

  // 🔹 States
  const [queue, setQueue] = useState([]); // songs from backend
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [progress, setProgress] = useState({ currentTime: 0, duration: 0 });

  const currentTrack = queue?.[currentIndex] || null;

  // 🔹 Fetch songs from backend
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/songs"); // adjust backend URL if needed
        setQueue(res.data || []);
      } catch (err) {
        console.error("Error fetching songs:", err.message);
      }
    };
    fetchSongs();
  }, []);

  // 🔹 Attach audio listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      setProgress({
        currentTime: audio.currentTime || 0,
        duration: audio.duration || 0,
      });
    };

    const onEnded = () => {
      if (repeat) {
        audio.currentTime = 0;
        audio.play();
      } else {
        next();
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    audio.volume = volume;

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
    };
  }, [repeat, volume]);

  // 🔹 When track changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    const wasPlaying = isPlaying;
    audio.src = currentTrack.fileUrl; // ✅ this comes from Song model (Cloudinary URL)
    audio.load();
    setProgress({ currentTime: 0, duration: audio.duration || 0 });

    if (wasPlaying) {
      audio.play().catch(() => {});
    }
  }, [currentIndex, currentTrack]); // eslint-disable-line

  // 🔹 Reflect play/pause state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.play().catch(() => {});
    else audio.pause();
  }, [isPlaying]);

  // 🔹 Controls
  const play = useCallback(() => setIsPlaying(true), []);
  const pause = useCallback(() => setIsPlaying(false), []);
  const togglePlay = useCallback(() => setIsPlaying((p) => !p), []);

  const setQueueAndPlay = useCallback((list, startIndex = 0) => {
    setQueue(list || []);
    setCurrentIndex(startIndex);
    setIsPlaying(true);
  }, []);

  const next = useCallback(() => {
    setCurrentIndex((prev) => {
      if (!queue.length) return 0;
      if (shuffle) {
        const r = Math.floor(Math.random() * queue.length);
        return r === prev && queue.length > 1 ? (r + 1) % queue.length : r;
      }
      return (prev + 1) % queue.length;
    });
  }, [queue, shuffle]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => {
      if (!queue.length) return 0;
      return (prev - 1 + queue.length) % queue.length;
    });
  }, [queue]);

  const seekTo = useCallback((seconds) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Number(seconds) || 0;
  }, []);

  const setPlayerVolume = useCallback((v) => {
    const val = Math.min(1, Math.max(0, Number(v)));
    setVolume(val);
    if (audioRef.current) audioRef.current.volume = val;
  }, []);

  // 🔹 Context value
  const value = useMemo(
    () => ({
      queue,
      currentIndex,
      currentTrack,
      isPlaying,
      shuffle,
      repeat,
      volume,
      progress,
      play,
      pause,
      togglePlay,
      next,
      prev,
      seekTo,
      setPlayerVolume,
      setQueueAndPlay,
      setShuffle: () => setShuffle((s) => !s),
      setRepeat: () => setRepeat((r) => !r),
    }),
    [
      queue,
      currentIndex,
      currentTrack,
      isPlaying,
      shuffle,
      repeat,
      volume,
      progress,
    ]
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      {/* hidden audio element that persists across routes */}
      <audio ref={audioRef} style={{ display: "none" }} />
    </PlayerContext.Provider>
  );
};
