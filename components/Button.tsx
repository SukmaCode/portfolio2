import React from "react";

export default function Button({
  label,
  href,
  className,
}: {
  label: string;
  href: string;
  className?: string;
}) {
  return (
    <button className={`text-center cursor-pointer ${className}`}>
      <a href={href}>{label}</a>
    </button>
  );
}
