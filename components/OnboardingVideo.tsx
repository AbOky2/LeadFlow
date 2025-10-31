'use client';

import { useState } from 'react';

interface OnboardingVideoProps {
  videoUrl?: string;
  title?: string;
  description?: string;
}

export default function OnboardingVideo({
  videoUrl = '/demo-video.mp4',
  title = 'Bienvenue sur LeadFlow AI',
  description = 'Découvrez comment générer des messages LinkedIn personnalisés en 2 minutes',
}: OnboardingVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg overflow-hidden">
      <div className="md:flex">
        {/* Video Section */}
        <div className="md:w-2/3 relative bg-black">
          {!isPlaying ? (
            <div className="relative aspect-video flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
              <button
                onClick={() => setIsPlaying(true)}
                className="group relative z-10"
                aria-label="Play video"
              >
                <div className="absolute inset-0 bg-white opacity-20 rounded-full blur-2xl group-hover:opacity-30 transition-opacity" />
                <div className="relative w-20 h-20 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg
                    className="w-8 h-8 text-blue-600 ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </button>
              
              {/* Thumbnail overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-8">
                  <svg
                    className="w-16 h-16 mx-auto mb-4 opacity-40"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-sm opacity-75">Cliquez pour voir la démo</p>
                </div>
              </div>
            </div>
          ) : (
            <video
              className="w-full aspect-video"
              controls
              autoPlay
              src={videoUrl}
            >
              Votre navigateur ne supporte pas la lecture de vidéos.
            </video>
          )}
        </div>

        {/* Content Section */}
        <div className="md:w-1/3 p-6 md:p-8 relative">
          <button
            onClick={() => setIsDismissed(true)}
            className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
            aria-label="Fermer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="text-white space-y-4">
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="text-blue-100">{description}</p>

            <div className="space-y-3 pt-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold">Messages personnalisés</h3>
                  <p className="text-sm text-blue-100">
                    Générés par IA en quelques secondes
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold">Ton authentique</h3>
                  <p className="text-sm text-blue-100">
                    Jamais vendeur, toujours professionnel
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold">Insights techniques</h3>
                  <p className="text-sm text-blue-100">
                    Apportez de la valeur à chaque message
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={() => setIsPlaying(true)}
                className="w-full bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Voir la démo complète
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

