'use client'

import React from 'react';
import loading from './animation_lntwnftg.json';
import dynamic from 'next/dynamic';
const Player = dynamic(() => import("./Player"), { ssr: false });

function LoadingUI() {
  return (
    <div className='flex items-center' style={{ height: 150, width: 200, overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div>
        <Player
          autoplay={true}
          loop={true}
          controls={true}
          src={loading}
          style={{ height: '175px', width: '175px', }}
        ></Player>
      </div >
    </div >
  );
}

export default LoadingUI;
