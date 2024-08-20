"use client";

import React, { ReactNode } from "react";
import Button from "../Button";

interface PageHeaderProps {
  title: string | ReactNode;
  subtitle?: string;
  className?: string;
  onBack?: () => void;
  rightConponent?: ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  className,
  onBack,
  rightConponent,
}) => {
  return (
    <div
      className={`flex flex-wrap items-start justify-start pt-4 pl-5 ml-2 ${className}`}
    >
      <div className="flex flex-1 gap-3">
        <Button
          icon="backPage"
          ghost
          onClick={onBack}
        />
        <div className="flex-1 mr-2 pb-4">
          <p className="text-2xl text-text-5 font-semibold capitalize">{title}</p>
          <p className="text-base text-text-4 mt-1">{subtitle}</p>
        </div>
      </div>
      <div className="flex space-x-2">{rightConponent}</div>
    </div>
  );
};
