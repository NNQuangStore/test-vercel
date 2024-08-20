import React from 'react'
import { InputIconProps } from './type';

const Pencil = ({ error }: InputIconProps) => {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.0833 7.43734L12.5417 3.93734L13.7083 2.77067C14.0278 2.45123 14.4203 2.2915 14.8858 2.2915C15.3508 2.2915 15.7431 2.45123 16.0625 2.77067L17.2292 3.93734C17.5486 4.25678 17.7153 4.64234 17.7292 5.094C17.7431 5.54511 17.5903 5.93039 17.2708 6.24984L16.0833 7.43734ZM15.1696 8.37188L6.04167 17.4998H2.91667C2.68655 17.4998 2.5 17.3133 2.5 17.0832L2.5 13.9582L11.628 4.83021L15.1696 8.37188Z" fill={error ? "#E8472E" : "#858F9B"} />
    </svg>
  )
}

export default Pencil;
