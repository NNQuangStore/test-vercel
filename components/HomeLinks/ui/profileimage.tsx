import Image from 'next/image';
import React from 'react';

interface ProfileImageProps {
  imageLoaded: boolean;
  src?: string;
  initials?: string;
  className?: string;
}

const ProfileImage: React.FC<ProfileImageProps> = ({
  imageLoaded,
  src,
  initials,
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      {imageLoaded ? (
        <Image
          src={src || ''}
          alt="Profile"
          height={32}
          width={32}
          className="rounded-full"
        />
      ) : (
        <div
          className="flex items-center justify-center h-8 w-8 rounded-full text-white font-bold bg-blue-500"
        >
          {initials}
        </div>
      )}
    </div>
  );
};

export default ProfileImage;
