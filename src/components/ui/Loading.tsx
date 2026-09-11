"use client";

import { useEffect, useState } from "react";
import "@/components/styles/Loading.css";
import { useLoading } from "@/context/LoadingProvider";
import { IDENTITY } from "@/lib/data";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  if (percent >= 100 && !loaded) {
    setTimeout(() => {
      setLoaded(true);
      setTimeout(() => {
        setIsLoaded(true);
      }, 800);
    }, 400);
  }

  useEffect(() => {
    if (isLoaded) {
      setClicked(true);
      setTimeout(() => {
        document.body.style.overflowY = "auto";
        setIsLoading(false);
      }, 700);
    }
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="#home" className="loader-title" data-cursor="disable">
          <span className="text-[#b74b4b] font-extrabold">{IDENTITY.name.split(" ")[0]}</span>
        </a>
        <div className={`loaderGame ${clicked ? "loader-out" : ""}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <div className="flex gap-8 whitespace-nowrap animate-marquee text-xs font-mono tracking-widest text-[#b74b4b] uppercase opacity-60">
            <span>AI Engineer // Systems Architect</span>
            <span>•</span>
            <span>Multimodal Intelligence</span>
            <span>•</span>
            <span>Autonomous Agentic Workflows</span>
            <span>•</span>
            <span>Deep Neural Perception</span>
            <span>•</span>
            <span>AI Engineer // Systems Architect</span>
          </div>
        </div>
        <div
          className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded ? "loading-complete" : ""}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Decrypting Neural 3D Core <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span className="text-[#b74b4b] font-extrabold">Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  let interval = setInterval(() => {
    if (percent <= 50) {
      const rand = Math.round(Math.random() * 8);
      percent = Math.min(percent + rand, 50);
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent = Math.min(percent + Math.round(Math.random() * 3), 94);
        setLoading(percent);
        if (percent >= 94) {
          clearInterval(interval);
        }
      }, 400);
    }
  }, 80);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent += 2;
          setLoading(Math.min(percent, 100));
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 10);
    });
  }
  return { loaded, percent, clear };
};
