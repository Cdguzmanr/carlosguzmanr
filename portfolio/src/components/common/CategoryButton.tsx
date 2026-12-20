import React from "react";

export interface CategoryButtonProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
  className?: string;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({
  label,
  isSelected,
  onClick,
  className = "",
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-canvas ${
        isSelected
          ? "bg-primary1 text-ink-on-dark border-primary1"
          : "bg-surface-card text-ink border-border-subtle hover:border-primary2 hover:text-primary2-dark"
      } ${className}`}
    >
      {label}
    </button>
  );
};

export default CategoryButton;
