import { useState, useEffect } from "react";

const Loading = ({ delay = 5000 }) => {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-base-100 px-4 text-center text-info">
      <span className="loading loading-lg loading-bars sm:loading-xl"></span>
      {slow && (
        <p aria-live="polite" className="max-w-sm text-sm text-base-content">
          Waking up the server. It runs on a free plan, so the first visit after a quiet period can
          take up to a minute.
        </p>
      )}
    </div>
  );
};

export default Loading;
