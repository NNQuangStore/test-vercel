import Icon from '@/assets/icons';
import { Avatar } from 'antd';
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
        <Avatar src={src || 'Fail'} size={32} alt='P' style={{ backgroundColor: '#fff'}} ><Icon type='account' /></Avatar>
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
