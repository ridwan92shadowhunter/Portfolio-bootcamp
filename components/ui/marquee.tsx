'use client'
import React from 'react';
import { Loader, LoaderCircleIcon, LoaderPinwheel, LucideLoaderCircle } from "lucide-react";

const Marquee = () => {
  return (
    <div className="w-full bg-primary-300 py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        
        <div className="flex items-center gap-12 mx-8">
          <span className="text-white text-2xl md:text-3xl lg:text-4xl font-bold tracking-wider">
            App Development
          </span>
          <svg
            className="w-20 h-20 text-white animate-spin-slow"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <Loader
              cx="25"
              cy="25"
              r="20"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray="8 8"
            />
          </svg>

          <span className="text-white text-2xl md:text-3xl lg:text-4xl font-bold tracking-wider">
            Website Development
          </span>
          <svg
            className="w-20 h-20 text-white animate-spin-slow"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <Loader
              cx="25"
              cy="25"
              r="20"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray="8 8"
            />
          </svg>

          <span className="text-white text-2xl md:text-3xl lg:text-4xl font-bold tracking-wider">
            Pixel Perfect
          </span>
          <svg
            className="w-20 h-20 text-white animate-spin-slow"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <Loader
              cx="25"
              cy="25"
              r="20"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray="8 8"
            />
          </svg>

          <span className="text-white text-2xl md:text-3xl lg:text-4xl font-bold tracking-wider">
            React Expert
          </span>
        </div>

        <div className="flex items-center gap-12 mx-8">
          <span className="text-white text-2xl md:text-3xl lg:text-4xl font-bold tracking-wider">
            App Development
          </span>
          <svg
            className="w-20 h-20 text-white animate-spin-slow"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <Loader
              cx="25"
              cy="25"
              r="20"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray="8 8"
            />
          </svg>

          <span className="text-white text-2xl md:text-3xl lg:text-4xl font-bold tracking-wider">
            Website Development
          </span>
          <svg
            className="w-20 h-20 text-white animate-spin-slow"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <Loader
              cx="25"
              cy="25"
              r="20"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray="8 8"
            />
          </svg>

          <span className="text-white text-2xl md:text-3xl lg:text-4xl font-bold tracking-wider">
            Pixel Perfect
          </span>
          <svg
            className="w-20 h-20 text-white animate-spin-slow"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <Loader
              cx="25"
              cy="25"
              r="20"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray="8 8"
            />
          </svg>

          <span className="text-white text-2xl md:text-3xl lg:text-4xl font-bold tracking-wider">
            React Expert
          </span>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 20s linear infinite;
        }
        @keyframes spin-slow {
          from {
            transform: rotate( “0deg” );
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Marquee;
