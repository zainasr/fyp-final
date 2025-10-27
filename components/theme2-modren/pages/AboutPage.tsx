
'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import { Theme2 } from '../types/styles';


import LoadingSpinner from '../sections/shared/LoadingSpinner';
import ErrorDisplay from '../sections/shared/ErrorDisplay';
import HeroSection from '../sections/about/HeroSection';
import StorySection from '../sections/about/StorySection';
import AwardsSection from '../sections/about/AwardsSection';
import TeamSection from '../sections/about/TeamSection';
import ValuesSection from '../sections/about/ValuesSection';
import MissionVisionSection from '../sections/about/MissionVisionSection';
import TimelineSection from '../sections/about/TimelineSection';
import CTABannerSection from '../sections/about/CTABannerSection';

export default function AboutPage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as unknown as Theme2;
  const params = useParams();
  const storeName = params.storename as string;

  // Validate Theme2 structure
  const isValidTheme = !!(
    theme?.pages?.about &&
    theme?.visuals?.colors &&
    theme?.components &&
    theme?.content?.about &&
    theme?.layout
  );

  // Loading state
  if (loading) {
    return <LoadingSpinner theme={theme} />;
  }

  // Error state
  if (error) {
    return <ErrorDisplay theme={theme} error={error} storeName={storeName} />;
  }

  // Invalid theme
  if (!isValidTheme) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
        padding: '1rem'
      }}>
        <div style={{
          textAlign: 'center',
          padding: 'clamp(1.5rem, 3vw, 2rem)',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          maxWidth: '500px'
        }}>
          <h1 style={{ 
            fontSize: 'clamp(1.5rem, 3vw, 2rem)', 
            marginBottom: '1rem', 
            color: '#dc3545' 
          }}>
            Invalid Theme Configuration
          </h1>
          <p style={{ 
            color: '#666', 
            fontSize: 'clamp(0.9375rem, 1.5vw, 1rem)' 
          }}>
            The theme is missing required properties. Please regenerate the theme.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: theme.visuals.colors.background.main,
      fontFamily: theme.visuals.typography.fonts.body
    }}>
      <HeroSection theme={theme} storeName={storeName} />
      <StorySection theme={theme} />
      <TimelineSection theme={theme} />
      <MissionVisionSection theme={theme} />
      <ValuesSection theme={theme} />
      <TeamSection theme={theme} />
      <AwardsSection theme={theme} />
      <CTABannerSection theme={theme} storeName={storeName} />
    </div>
  );
}