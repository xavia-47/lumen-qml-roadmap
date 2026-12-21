import React from 'react';

/**
 * Renders strings containing backtick-wrapped tokens as crisp JetBrains Mono chips.
 * Example: "Build `HeaderBrand.qml` with `#000000`"
 */
export default function RichText({ text, className = '' }) {
  if (!text) return null;
  const parts = text.split(/(`[^`]+`)/g);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          const code = part.slice(1, -1);
          const isObdNotFound = code === 'P9999';
          const isObdOk = /^P0\d{3}$/.test(code);
          const isHex = /^#[0-9A-Fa-f]{6}$/.test(code);

          return (
            <code
              key={index}
              className={`mono-chip mx-0.5 inline-flex items-center gap-1 align-baseline ${
                isObdNotFound
                  ? '!border-[#EF4444]/40 !bg-[#EF4444]/10 !text-[#F87171]'
                  : isObdOk
                  ? '!border-[#22C55E]/40 !bg-[#22C55E]/10 !text-[#4ADE80]'
                  : ''
              }`}
            >
              {isHex && (
                <span
                  className="inline-block h-2 w-2 rounded-[2px] border border-[#444444]"
                  style={{ backgroundColor: code }}
                  aria-hidden="true"
                />
              )}
              {code}
            </code>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </span>
  );
}

