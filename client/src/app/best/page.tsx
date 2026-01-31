"use client";

import React from 'react';
import Image from 'next/image';

interface Album {
  id: number;
  title: string;
  artist: string;
  coverUrl: string;
}

interface BestsellersProps {
  albums?: Album[];
}

const defaultAlbums: Album[] = [
  {
    id: 1,
    title: "In Utero",
    artist: "Nirvana",
    coverUrl: "https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=500&h=500&fit=crop"
  },
  {
    id: 2,
    title: "Diamond Life",
    artist: "Sade",
    coverUrl: "https://images.unsplash.com/photo-1520166012956-add9ba0835cb?w=500&h=500&fit=crop"
  },
  {
    id: 3,
    title: "Dark Side of the Moon",
    artist: "Pink Floyd",
    coverUrl: "https://images.unsplash.com/photo-1542727934-07691d6ebf0c?w=500&h=500&fit=crop"
  },
  // Add more default albums as needed
];

export default function Bestsellers({ albums = defaultAlbums }: BestsellersProps) {
  return (
    <div className="w-full bg-black min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12 text-[#F0D890] font-serif">
          BESTSELLERS
        </h1>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {albums.map((album) => (
            <div
              key={album.id}
              className="group relative aspect-square overflow-hidden rounded-lg transition-transform duration-300 hover:scale-105"
            >
              <Image
                src={album.coverUrl}
                alt={`${album.title} by ${album.artist}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-opacity duration-300">
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center p-4">
                  <h3 className="text-lg font-bold">{album.title}</h3>
                  <p className="text-sm">{album.artist}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}