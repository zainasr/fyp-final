// theme2/pages/AboutPage.tsx
'use client';

import Button from '@/components/Button';
import { usePreviewTheme } from '@/context/PreviewThemeProvider';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AboutPage() {
  const { theme: rawTheme, loading, error } = usePreviewTheme();
  const theme = rawTheme as import('../types/styles').Theme2;
  const params = useParams();
  const storeName = params.storename as string;

  // States for team data
  const [teamData, setTeamData] = useState(theme.content.about.teamMembers);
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
        setTeamData(theme.content.about.teamMembers);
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
        backgroundColor: theme.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          color: theme.visuals.colors.text.secondary
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: `4px solid ${theme.visuals.colors.brand.secondary}`,
            borderTop: `4px solid ${theme.visuals.colors.brand.primary}`,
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
        backgroundColor: theme.visuals.colors.background.main
      }}>
        <div style={{
          textAlign: 'center',
          padding: theme.components.card.padding,
          backgroundColor: theme.visuals.colors.background.main,
          borderRadius: theme.visuals.effects.radius.large,
          boxShadow: theme.visuals.effects.shadows.medium
        }}>
          <h1 style={{
            fontSize: theme.visuals.typography.sizes.title,
            marginBottom: '1rem',
            color: theme.visuals.colors.state.error
          }}>Error</h1>
          <p style={{
            color: theme.visuals.colors.text.secondary,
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
        height: theme.pages.about.header.height,
        background: `linear-gradient(rgba(26,26,26,0.7), rgba(26,26,26,0.7)), url(${theme.images.about.hero.background}) center/cover no-repeat`,
        position: 'relative',
        color: theme.visuals.colors.text.inverse,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: theme.layout.container.maxWidth,
          padding: theme.layout.container.padding,
          position: 'relative',
          zIndex: 1
        }}>
          <h1 style={{
            fontSize: theme.visuals.typography.sizes.title,
            marginBottom: '1.5rem'
          }}>
            {theme.content.about.heroTitle}
          </h1>
          <p style={{
            fontSize: theme.visuals.typography.sizes.subtitle,
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            {theme.content.about.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section style={{
        padding: theme.layout.section.padding.top,
        background: theme.visuals.colors.background.main
      }}>
        <div style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
          padding: theme.layout.container.padding
        }}>
          <div>
            <h2 style={{
              fontSize: theme.visuals.typography.sizes.heading,
              marginBottom: '2rem',
              color: theme.visuals.colors.text.primary
            }}>
              {theme.content.about.storyTitle}
            </h2>
            <div style={{
              color: theme.visuals.colors.text.secondary,
              fontSize: theme.visuals.typography.sizes.body,
              lineHeight: '1.8'
            }}>
              <p style={{ marginBottom: '1.5rem' }}>
                {theme.content.about.storyParagraph1}
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                {theme.content.about.storyParagraph2}
              </p>
              <p>
                {theme.content.about.storyParagraph3}
              </p>
            </div>
          </div>
          <div style={{
            width: '100%',
            height: theme.pages.about.story.imageSize,
            borderRadius: theme.visuals.effects.radius.large,
            overflow: 'hidden'
          }}>
            <img
              src={theme.images.about.story.image}
              alt="Our Story"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section style={{
        background: theme.pages.about.missionVision.background,
        padding: theme.pages.about.missionVision.padding
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: theme.pages.about.missionVision.gap,
          padding: '0 2rem'
        }}>
          {/* Mission Card */}
          <div style={{
            background: theme.pages.about.missionVision.card.background,
            padding: theme.pages.about.missionVision.card.padding,
            borderRadius: theme.pages.about.missionVision.card.borderRadius,
            boxShadow: theme.pages.about.missionVision.card.shadow
          }}>
            <h2 style={{
              fontSize: theme.pages.about.missionVision.title.fontSize,
              color: theme.pages.about.missionVision.title.color,
              marginBottom: theme.pages.about.missionVision.title.marginBottom
            }}>{theme.content.about.missionTitle}</h2>
            <p style={{
              fontSize: theme.pages.about.missionVision.content.fontSize,
              lineHeight: theme.pages.about.missionVision.content.lineHeight,
              color: theme.pages.about.missionVision.content.color
            }}>
              {theme.content.about.missionText}
            </p>
          </div>

          {/* Vision Card */}
          <div style={{
            background: theme.pages.about.missionVision.card.background,
            padding: theme.pages.about.missionVision.card.padding,
            borderRadius: theme.pages.about.missionVision.card.borderRadius,
            boxShadow: theme.pages.about.missionVision.card.shadow
          }}>
            <h2 style={{
              fontSize: theme.pages.about.missionVision.title.fontSize,
              color: theme.pages.about.missionVision.title.color,
              marginBottom: theme.pages.about.missionVision.title.marginBottom
            }}>{theme.content.about.visionTitle}</h2>
            <p style={{
              fontSize: theme.pages.about.missionVision.content.fontSize,
              lineHeight: theme.pages.about.missionVision.content.lineHeight,
              color: theme.pages.about.missionVision.content.color
            }}>
              {theme.content.about.visionText}
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section style={{
        padding: theme.layout.section.padding.top,
        backgroundColor: theme.visuals.colors.background.main
      }}>
        <div style={{
          maxWidth: theme.layout.container.maxWidth,
          margin: '0 auto',
          padding: theme.layout.container.padding
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            <h2 style={{
              fontSize: theme.visuals.typography.sizes.heading,
              marginBottom: '1rem',
              color: theme.visuals.colors.text.primary
            }}>
              {theme.content.about.teamTitle}
            </h2>
            <p style={{
              color: theme.visuals.colors.text.secondary,
              fontSize: theme.visuals.typography.sizes.body
            }}>
              {theme.content.about.teamSubtitle}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${theme.pages.about.team.grid.columns}, 1fr)`,
            gap: theme.pages.about.team.grid.gap
          }}>
            {dataLoading ? (
              // Team member skeletons
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} style={{
                  background: theme.visuals.colors.background.alt,
                  borderRadius: theme.visuals.effects.radius.medium,
                  padding: theme.components.card.padding,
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
                    width: theme.pages.about.team.card.imageSize,
                    height: theme.pages.about.team.card.imageSize,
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
                    fontSize: theme.visuals.typography.sizes.heading,
                    marginBottom: '0.5rem',
                    color: theme.visuals.colors.text.primary
                  }}>
                    {member.name}
                  </h3>
                  <p style={{
                    color: theme.visuals.colors.text.secondary,
                    marginBottom: '1rem'
                  }}>
                    {member.role}
                  </p>
                  <p style={{
                    color: theme.visuals.colors.text.secondary,
                    fontSize: theme.visuals.typography.sizes.small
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