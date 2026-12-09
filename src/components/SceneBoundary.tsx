"use client";

import React from "react";

interface State {
  failed: boolean;
}

/** WebGL error boundary — a designed static fallback, never a blank hole. */
export default class SceneBoundary extends React.Component<
  { children: React.ReactNode; fallbackLabel?: string },
  State
> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.warn("WebGL scene failed, showing static fallback:", error.message);
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="cover-rings flex h-full w-full items-center justify-center bg-carbon" role="img" aria-label={this.props.fallbackLabel ?? "Abstract geometric artwork"}>
          <span className="font-display text-[26vw] font-bold leading-none text-outline md:text-[11rem]">D</span>
        </div>
      );
    }
    return this.props.children;
  }
}
