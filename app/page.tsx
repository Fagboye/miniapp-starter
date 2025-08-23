'use client';

import Image from "next/image";
import React from 'react'
import { useContext } from 'react';
import { useMiniAppContext } from '@/providers/MiniAppContext';
import Navbar from './components/Navbar';


export default function Home() {
  const context = useMiniAppContext();
  
  // Handle loading/error states
  if (!context) {
    return <div>Loading...</div>;
  }
  
  const { user, client, location, features } = context;
  
  
  return (
    <div>
      <Navbar user={user} />
    </div>
  );
}
