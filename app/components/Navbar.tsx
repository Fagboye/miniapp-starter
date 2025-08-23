import React from 'react'
import Image from 'next/image';

// Props interface for Navbar component
// Expects a 'user' object, which may contain profile information such as pfpUrl and displayName
interface NavbarProps {
  user: any;
}

// Navbar component displays a logo and the user's profile picture (if available)
const Navbar: React.FC<NavbarProps> = ({ user }) => {
  return (
    // Main navbar container with flex layout for horizontal alignment
    <div className='w-full flex flex-row justify-between items-center p-4 px-6'>
        {/* Logo of the application */}
        <Image
          src="/icon.PNG"
          alt="App Logo"
          width={60}
          height={60}
          className="object-cover"
          onError={(e) => {
            console.error('Navbar: Failed to load logo image', { src: '/icon.PNG', error: e });
          }}
        />

        {/* app name */}
        <p className='font-bold font-mono '>
            App Name
        </p>

        {/* User profile picture or fallback placeholder */}
        {user?.pfpUrl ? (
        <Image
            src={user.pfpUrl}
            alt={`${user.displayName || 'User'}'s profile picture`}
            width={50}
            height={50}
            className="rounded-full object-cover"
            onError={(e) => {
              // Log error for debugging with context
              console.error('Navbar: Failed to load user image', { pfpUrl: user.pfpUrl, error: e });
            }}
            unoptimized
        />
        ) : (
        // Placeholder shown when no profile picture is available
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-xl">
            ?
        </div>
        )}
    </div>
  );
}

export default Navbar;