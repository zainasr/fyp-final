// theme2/pages/AboutPage.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import { theme2Config } from '../config/theme2Config';
import Button from '@/components/Button';

export default function AboutPage() {
  const { theme, loading, error } = usePreviewTheme();
  const params = useParams();
  const storeName = params.storename as string;
  
  // States for team data
  const [teamData, setTeamData] = useState(theme2Config.content.about.teamMembers);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  // Fetch team data if needed
  useEffect(() => {
    const fetchTeamData = async () => {
      if (!storeName) return;
      
      try {
        setDataLoading(true);
        // You can add API call here if team data comes from backend
        // For now using static data from theme2Config
        setTeamData(theme2Config.content.about.teamMembers);
        setDataLoading(false);
      } catch (err) {
        console.error('Error fetching team data:', err);
        setDataError(err instanceof Error ? err.message : 'Failed to fetch team data');
        setDataLoading(false);
      }
    };
    
    fetchTeamData();
  }, [storeName]);

  // Loading state
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme2Config.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          color: theme2Config.visuals.colors.text.secondary
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: `4px solid ${theme2Config.visuals.colors.brand.secondary}`,
            borderTop: `4px solid ${theme2Config.visuals.colors.brand.primary}`,
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          Loading about page...
        </div>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // Error state
  if (error || dataError) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme2Config.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          padding: theme2Config.components.card.padding,
          backgroundColor: theme2Config.visuals.colors.background.main,
          borderRadius: theme2Config.visuals.effects.radius.large,
          boxShadow: theme2Config.visuals.effects.shadows.medium
        }}>
          <h1 style={{
            fontSize: theme2Config.visuals.typography.sizes.title,
            marginBottom: '1rem',
            color: theme2Config.visuals.colors.state.error
          }}>Error</h1>
          <p style={{
            color: theme2Config.visuals.colors.text.secondary,
            marginBottom: '1.5rem'
          }}>{error || dataError}</p>
          <Link href={`/${storeName}/preview`}>
            <Button variant="primary" size="large">
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        height: theme2Config.pages.about.header.height,
        background: `linear-gradient(rgba(26,26,26,0.7), rgba(26,26,26,0.7)), url('/images/about-hero.jpg') center/cover no-repeat`,
        position: 'relative',
        color: theme2Config.visuals.colors.text.inverse,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: theme2Config.layout.container.maxWidth,
          padding: theme2Config.layout.container.padding,
          position: 'relative',
          zIndex: 1
        }}>
          <h1 style={{
            fontSize: theme2Config.visuals.typography.sizes.title,
            marginBottom: '1.5rem'
          }}>
            {theme2Config.content.about.heroTitle}
          </h1>
          <p style={{
            fontSize: theme2Config.visuals.typography.sizes.subtitle,
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            {theme2Config.content.about.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section style={{
        padding: theme2Config.layout.section.padding.top,
        background: theme2Config.visuals.colors.background.main
      }}>
        <div style={{
          maxWidth: theme2Config.layout.container.maxWidth,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
          padding: theme2Config.layout.container.padding
        }}>
          <div>
            <h2 style={{
              fontSize: theme2Config.visuals.typography.sizes.heading,
              marginBottom: '2rem',
              color: theme2Config.visuals.colors.text.primary
            }}>
              {theme2Config.content.about.storyTitle}
            </h2>
            <div style={{
              color: theme2Config.visuals.colors.text.secondary,
              fontSize: theme2Config.visuals.typography.sizes.body,
              lineHeight: '1.8'
            }}>
              <p style={{ marginBottom: '1.5rem' }}>
                {theme2Config.content.about.storyParagraph1}
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                {theme2Config.content.about.storyParagraph2}
              </p>
              <p>
                {theme2Config.content.about.storyParagraph3}
              </p>
            </div>
          </div>
          <div style={{
            width: '100%',
            height: theme2Config.pages.about.story.imageSize,
            background: '#F0F0F0',
            borderRadius: theme2Config.visuals.effects.radius.large
          }}>
            {/* Story image placeholder */}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section style={{
        background: theme2Config.pages.about.missionVision.background,
        padding: theme2Config.pages.about.missionVision.padding
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: theme2Config.pages.about.missionVision.gap,
          padding: '0 2rem'
        }}>
          {/* Mission Card */}
          <div style={{
            background: theme2Config.pages.about.missionVision.card.background,
            padding: theme2Config.pages.about.missionVision.card.padding,
            borderRadius: theme2Config.pages.about.missionVision.card.borderRadius,
            boxShadow: theme2Config.pages.about.missionVision.card.shadow
          }}>
            <h2 style={{
              fontSize: theme2Config.pages.about.missionVision.title.fontSize,
              color: theme2Config.pages.about.missionVision.title.color,
              marginBottom: theme2Config.pages.about.missionVision.title.marginBottom
            }}>{theme2Config.content.about.missionTitle}</h2>
            <p style={{
              fontSize: theme2Config.pages.about.missionVision.content.fontSize,
              lineHeight: theme2Config.pages.about.missionVision.content.lineHeight,
              color: theme2Config.pages.about.missionVision.content.color
            }}>
              {theme2Config.content.about.missionText}
            </p>
          </div>

          {/* Vision Card */}
          <div style={{
            background: theme2Config.pages.about.missionVision.card.background,
            padding: theme2Config.pages.about.missionVision.card.padding,
            borderRadius: theme2Config.pages.about.missionVision.card.borderRadius,
            boxShadow: theme2Config.pages.about.missionVision.card.shadow
          }}>
            <h2 style={{
              fontSize: theme2Config.pages.about.missionVision.title.fontSize,
              color: theme2Config.pages.about.missionVision.title.color,
              marginBottom: theme2Config.pages.about.missionVision.title.marginBottom
            }}>{theme2Config.content.about.visionTitle}</h2>
            <p style={{
              fontSize: theme2Config.pages.about.missionVision.content.fontSize,
              lineHeight: theme2Config.pages.about.missionVision.content.lineHeight,
              color: theme2Config.pages.about.missionVision.content.color
            }}>
              {theme2Config.content.about.visionText}
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section style={{
        padding: theme2Config.layout.section.padding.top,
        backgroundColor: theme2Config.visuals.colors.background.main
      }}>
        <div style={{
          maxWidth: theme2Config.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme2Config.layout.container.padding
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            <h2 style={{
              fontSize: theme2Config.visuals.typography.sizes.heading,
              marginBottom: '1rem',
              color: theme2Config.visuals.colors.text.primary
            }}>
              {theme2Config.content.about.teamTitle}
            </h2>
            <p style={{
              color: theme2Config.visuals.colors.text.secondary,
              fontSize: theme2Config.visuals.typography.sizes.body
            }}>
              {theme2Config.content.about.teamSubtitle}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${theme2Config.pages.about.team.grid.columns}, 1fr)`,
            gap: theme2Config.pages.about.team.grid.gap
          }}>
            {dataLoading ? (
              // Team member skeletons
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} style={{
                  background: theme2Config.visuals.colors.background.alt,
                  borderRadius: theme2Config.visuals.effects.radius.medium,
                  padding: theme2Config.components.card.padding,
                  animation: 'pulse 1.5s infinite'
                }}>
                  <div style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: '#E5E7EB',
                    margin: '0 auto 1rem'
                  }}></div>
                  <div style={{
                    height: '24px',
                    background: '#E5E7EB',
                    borderRadius: '4px',
                    marginBottom: '0.5rem'
                  }}></div>
                  <div style={{
                    height: '20px',
                    background: '#E5E7EB',
                    borderRadius: '4px',
                    width: '80%',
                    margin: '0 auto'
                  }}></div>
                </div>
              ))
            ) : (
              teamData.map((member, index) => (
                <div key={index} style={{
                  textAlign: 'center'
                }}>
                  <div style={{
                    width: theme2Config.pages.about.team.card.imageSize,
                    height: theme2Config.pages.about.team.card.imageSize,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    margin: '0 auto 1.5rem'
                  }}>
                    <img 
                      src={member.imageUrl}
                      alt={member.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                  <h3 style={{
                    fontSize: theme2Config.visuals.typography.sizes.heading,
                    marginBottom: '0.5rem',
                    color: theme2Config.visuals.colors.text.primary
                  }}>
                    {member.name}
                  </h3>
                  <p style={{
                    color: theme2Config.visuals.colors.text.secondary,
                    marginBottom: '1rem'
                  }}>
                    {member.role}
                  </p>
                  <p style={{
                    color: theme2Config.visuals.colors.text.secondary,
                    fontSize: theme2Config.visuals.typography.sizes.small
                  }}>
                    {member.description}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}