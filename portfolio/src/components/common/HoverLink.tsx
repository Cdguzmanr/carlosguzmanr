import React from "react";
import { Link, type LinkProps } from "react-router-dom";

interface HoverLinkProps extends LinkProps {
  name: string;
  className?: string;
}

const HoverLink: React.FC<HoverLinkProps> = ({
  name,
  className = "",
  target = "_self",
  ...rest // spread the remaining LinkProps, so I can pass the default 'to', 'state', etc.
}) => {
  return (
    <Link
      target={target}
      className={`group rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2-light ${className}`}
      rel="noopener noreferrer"
      {...rest}
    >
      {name}
      <span
        aria-hidden="true"
        className="block h-0.5 w-full bg-current origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300"
      />
    </Link>
  );
};

export default HoverLink;
