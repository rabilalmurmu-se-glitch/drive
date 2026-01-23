import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaExclamationTriangle } from "react-icons/fa";

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--color-bg))] px-4">
      <div
        className="
          max-w-md w-full text-center
          bg-[rgb(var(--color-surface))]
          border border-[rgb(var(--color-border))]
          rounded-2xl p-8
          shadow-lg
        "
      >
        {/* Icon */}
        <div className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-accent))] text-2xl">
          <FaExclamationTriangle />
        </div>

        {/* Title */}
        <h1 className="text-5xl font-bold text-[rgb(var(--color-text))]">
          404
        </h1>

        <p className="mt-3 text-lg font-medium text-[rgb(var(--color-text))]">
          Page not found
        </p>

        <p className="mt-2 text-sm text-[rgb(var(--color-muted))]">
          Sorry, the page you’re looking for doesn’t exist or has been moved.
        </p>

        {/* Action */}
        <Link
          to="/"
          className="
            inline-flex items-center gap-2 mt-6
            px-5 py-3 rounded-xl
            bg-[rgb(var(--color-accent))]
            text-[rgb(var(--color-text))] font-semibold
            hover:bg-[rgb(var(--color-accent))]/90
            transition
          "
        >
          <FaHome />
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
