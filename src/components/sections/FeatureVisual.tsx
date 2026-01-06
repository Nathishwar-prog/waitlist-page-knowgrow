"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

interface AudioAnalyzerData {
  level: number;
  bass: number;
  mid: number;
  treble: number;
}

const VoicePoweredOrbWithAudio = ({
  audioData,
  isPlaying,
}: {
  audioData: AudioAnalyzerData;
  isPlaying: boolean;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      timeRef.current += 0.016;
      const time = timeRef.current;

      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const baseRadius = Math.min(rect.width, rect.height) * 0.25;

      const { level, bass, mid, treble } = audioData;
      const pulseAmount = isPlaying ? level * 30 : 0;
      const radius = baseRadius + pulseAmount;

      const outerGlowRadius = radius * (1.8 + (isPlaying ? bass * 0.5 : 0));
      const outerGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        radius * 0.5,
        centerX,
        centerY,
        outerGlowRadius
      );

      const hueShift = isPlaying ? mid * 30 : 0;
      const baseHue = 250 + hueShift;

      outerGradient.addColorStop(0, `hsla(${baseHue}, 80%, 60%, ${0.4 + (isPlaying ? level * 0.3 : 0)})`);
      outerGradient.addColorStop(0.5, `hsla(${baseHue + 30}, 70%, 50%, ${0.2 + (isPlaying ? bass * 0.2 : 0)})`);
      outerGradient.addColorStop(1, "hsla(0, 0%, 0%, 0)");

      ctx.fillStyle = outerGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, outerGlowRadius, 0, Math.PI * 2);
      ctx.fill();

      const numRings = 3;
      for (let i = 0; i < numRings; i++) {
        const ringOffset = i * 8;
        const ringRadius = radius + ringOffset + (isPlaying ? Math.sin(time * 2 + i) * treble * 10 : Math.sin(time * 0.5 + i) * 3);
        const ringAlpha = 0.6 - i * 0.15 + (isPlaying ? level * 0.2 : 0);

        ctx.beginPath();
        ctx.strokeStyle = `hsla(${baseHue + i * 20}, 80%, 60%, ${ringAlpha})`;
        ctx.lineWidth = 3 - i * 0.5;
        ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      const coreGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        radius - 10
      );
      coreGradient.addColorStop(0, "#000000");
      coreGradient.addColorStop(0.7, "#050510");
      coreGradient.addColorStop(1, "#0a0a20");

      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius - 10, 0, Math.PI * 2);
      ctx.fill();

      if (isPlaying && level > 0.1) {
        const numWaves = 8;
        for (let i = 0; i < numWaves; i++) {
          const angle = (i / numWaves) * Math.PI * 2 + time;
          const waveRadius = radius - 5;
          const waveAmplitude = 5 + bass * 20;
          const waveX = centerX + Math.cos(angle) * (waveRadius + Math.sin(time * 3 + i) * waveAmplitude);
          const waveY = centerY + Math.sin(angle) * (waveRadius + Math.sin(time * 3 + i) * waveAmplitude);

          ctx.beginPath();
          ctx.fillStyle = `hsla(${baseHue + i * 10}, 90%, 70%, ${0.3 + treble * 0.4})`;
          ctx.arc(waveX, waveY, 3 + mid * 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [audioData, isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ width: "100%", height: "100%" }}
    />
  );
};

export default function FeatureVisual() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioData, setAudioData] = useState<AudioAnalyzerData>({
    level: 0,
    bass: 0,
    mid: 0,
    treble: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const animationFrameRef = useRef<number>();

  const analyzeAudio = useCallback(() => {
    if (!analyserRef.current || !dataArrayRef.current) return;

    analyserRef.current.getByteFrequencyData(dataArrayRef.current);

    const bufferLength = dataArrayRef.current.length;
    const bassEnd = Math.floor(bufferLength * 0.1);
    const midEnd = Math.floor(bufferLength * 0.5);

    let bassSum = 0;
    let midSum = 0;
    let trebleSum = 0;
    let totalSum = 0;

    for (let i = 0; i < bufferLength; i++) {
      const value = dataArrayRef.current[i] / 255;
      totalSum += value;

      if (i < bassEnd) {
        bassSum += value;
      } else if (i < midEnd) {
        midSum += value;
      } else {
        trebleSum += value;
      }
    }

    const level = totalSum / bufferLength;
    const bass = bassSum / bassEnd;
    const mid = midSum / (midEnd - bassEnd);
    const treble = trebleSum / (bufferLength - midEnd);

    setAudioData({
      level: Math.min(level * 2, 1),
      bass: Math.min(bass * 1.5, 1),
      mid: Math.min(mid * 1.5, 1),
      treble: Math.min(treble * 2, 1),
    });

    animationFrameRef.current = requestAnimationFrame(analyzeAudio);
  }, []);

  const initAudio = useCallback(async () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/overview.mp3");
      audioRef.current.crossOrigin = "anonymous";
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    if (audioContextRef.current.state === "suspended") {
      await audioContextRef.current.resume();
    }

    if (!sourceRef.current) {
      sourceRef.current = audioContextRef.current.createMediaElementSource(audioRef.current);
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      analyserRef.current.smoothingTimeConstant = 0.8;

      sourceRef.current.connect(analyserRef.current);
      analyserRef.current.connect(audioContextRef.current.destination);

      dataArrayRef.current = new Uint8Array(analyserRef.current.frequencyBinCount);
    }
  }, []);

  const togglePlay = async () => {
    try {
      await initAudio();

      if (!audioRef.current) return;

      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        setAudioData({ level: 0, bass: 0, mid: 0, treble: 0 });
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
        analyzeAudio();
      }
    } catch (error) {
      console.error("Error playing audio:", error);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;

    const handleEnded = () => {
      setIsPlaying(false);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      setAudioData({ level: 0, bass: 0, mid: 0, treble: 0 });
    };

    if (audio) {
      audio.addEventListener("ended", handleEnded);
    }

    return () => {
      if (audio) {
        audio.removeEventListener("ended", handleEnded);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      sourceRef.current = null;
      analyserRef.current = null;
    };
  }, []);

  return (
    <div className="relative space-y-12 mb-32 pt-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-center tracking-tight mb-20 font-display text-white"
        style={{ fontSize: "2.5rem", lineHeight: "1.2", letterSpacing: "-0.025em" }}
      >
        What KnowGrow Does
      </motion.h2>

      <div className="relative flex flex-col items-center justify-center w-full py-20 overflow-hidden">
        <div className="relative w-96 h-96 mb-16 flex items-center justify-center">
          <div className="relative w-full h-full z-10">
            <VoicePoweredOrbWithAudio audioData={audioData} isPlaying={isPlaying} />
          </div>
          <motion.div
            animate={{
              scale: isPlaying ? 1 + audioData.level * 0.3 : 1,
              opacity: isPlaying ? 0.2 + audioData.bass * 0.3 : 0.2,
            }}
            transition={{ duration: 0.1 }}
            className="absolute inset-0 bg-blue-500/20 blur-[80px] rounded-full -z-10"
          />
        </div>

        <div className="relative w-full max-w-4xl h-60 flex items-center justify-center">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"
              animate={{
                scaleX: isPlaying ? 0.8 + audioData.level * 0.6 + (i % 2 === 0 ? audioData.bass : audioData.treble) * 0.4 : [0.8, 1.1, 0.8],
                opacity: isPlaying ? 0.3 + audioData.level * 0.5 : [0.2, 0.5, 0.2],
                y: (i - 4) * (4 + (isPlaying ? audioData.bass * 4 : 0)),
              }}
              transition={{
                duration: isPlaying ? 0.05 : 3 + i * 0.5,
                repeat: isPlaying ? 0 : Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          <motion.button
            onClick={togglePlay}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`z-10 w-14 h-14 rounded-full backdrop-blur-md flex items-center justify-center cursor-pointer border shadow-lg transition-all duration-300 ${
              isPlaying
                ? "bg-white/20 border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                : "bg-white/5 border-white/20"
            }`}
          >
            {isPlaying ? (
              <div className="flex gap-1">
                <div className="w-1 h-4 bg-white rounded-full" />
                <div className="w-1 h-4 bg-white rounded-full" />
              </div>
            ) : (
              <div className="ml-1 w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent" />
            )}
          </motion.button>
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-white/20 via-white/5 to-transparent z-0" />
      </div>
    </div>
  );
}
