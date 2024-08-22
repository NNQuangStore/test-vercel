import React from "react";

interface LabelProps {
  text: string;
  required?: boolean;
}
const Label: React.FC<LabelProps> = ({ text, required }) => {
  return (
    <p className="flex gap-1 text-text-6 text-sm font-medium">
      {text} {required && <span className="text-red-600">*</span>}
    </p>
  );
};

export default Label;
