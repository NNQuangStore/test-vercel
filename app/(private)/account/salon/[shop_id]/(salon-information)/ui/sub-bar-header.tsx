import React from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
interface SubBarHeaderProps {
  name: string;
  detail: string;
  onBack?: () => void;
}

const SubBarHeader: React.FC<SubBarHeaderProps> = ({ name, detail, onBack }) => {
  const router = useRouter();
  return (
    <div className="flex flex-nowrap items-start justify-start pt-4 gap-4">
      <Button
        icon="backPageWhite"
        primary
        className="bg-transparent"
        onClick={onBack}
      />
      <div className="flex-1 mr-2 pb-4">
        <p className="text-2xl text-text-1 font-semibold capitalize">{name}</p>
        <p className="text-sm text-text-2 mt-1">{detail}</p>
      </div>
    </div>
  );
};

export default SubBarHeader;
