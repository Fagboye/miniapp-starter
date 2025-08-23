'use client';

import Image from "next/image";
import React from 'react'
import { useContext } from 'react';
import { useMiniAppContext } from '@/providers/MiniAppContext';

export default function Home() {
  const context = useMiniAppContext();
  
  // Handle loading/error states
  if (!context) {
    return <div>Loading...</div>;
  }
  
  const { user, client, location, features } = context;
  
  
  return (
    <div>
      <p>Hello {user.fid}, {user.displayName || 'User'} </p>
      <p>{user.bio || 'No bio available'}</p>
      {user.pfpUrl ? (
        <Image
          src={user.pfpUrl}
          alt={`${user.displayName || 'User'}'s profile picture`}
          width={80}
          height={80}
          className="rounded-full w-20 h-20 object-cover"
          onError={(e) => {
            // Log error for debugging
            console.error('Failed to load user image', { pfpUrl: user.pfpUrl, error: e });
            // Optionally, you could set a fallback image here
          }}
        />
      ) : (
        <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-2xl">
          ?
        </div>
      )}
    </div>
  );
}
