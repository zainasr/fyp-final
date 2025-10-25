'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '../../context/PreviewThemeProvider';
import Button from '../Button';

// Function to detect if we're on a subdomain
function isSubdomain(): boolean {
  if (typeof window === 'undefined') return false;
  const hostname = window.location.hostname;
  const cleanHostname = hostname.replace(/^www\./, '');

  // Check if it's the main domain
  if (cleanHostname === 'livewebify.app' || cleanHostname === 'localhost:3000' || cleanHostname === 'localhost') {
    return false;
  }

  // Check if it has subdomain structure
  const parts = cleanHostname.split('.');
  return parts.length >= 3;
}

export default function AboutPageComponent() {
  const { theme } = usePreviewTheme();
  // const theme = rawTheme as import('../../config/defaultTheme').defaultTheme;

  const { storename } = useParams();

  // Set basePath based on whether we're on a subdomain or not
  const basePath = isSubdomain() ? '' : `/${storename}/preview`;

  // Use optional chaining and type assertion to safely access teamMembers
  const teamMembers = (theme.content?.about as any)?.teamMembers || [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      description: "Passionate about bringing quality products to customers worldwide.",
      imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Michael Chennn",
      role: "Head of Product",
      description: "Expert in curating the best products for our customers.",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Emily Rodriguez",
      role: "Customer Success",
      description: "Dedicated to ensuring every customer has an amazing experience.",
      imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "David Kim",
      role: "Operations Manager",
      description: "Ensures smooth operations and fast delivery worldwide.",
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
    }
  ];

  const values = [
    {
      title: (theme.content?.about as any)?.missionTitle || 'Our Mission',
      description: (theme.content?.about as any)?.missionText || 'To make online shopping accessible, enjoyable, and reliable for everyone.',
      icon: '🎯'
    },
    {
      title: (theme.content?.about as any)?.visionTitle || 'Our Vision',
      description: (theme.content?.about as any)?.visionText || 'To become the leading e-commerce platform that connects customers with the products they love.',
      icon: '🔮'
    },
    {
      title: (theme.content?.about as any)?.valuesTitle || 'Our Values',
      description: (theme.content?.about as any)?.valuesText || 'Quality, integrity, customer satisfaction, and innovation drive everything we do.',
      icon: '⭐'
    }
  ];

  return (
    <div style={{
      backgroundColor: (theme as any).pageSection?.backgroundColor || '#ffffff'
    }}>
      {/* Hero Section */}
      <section style={{
        background: (theme as any).hero?.backgroundImage,
        color: (theme as any).hero?.color,
        padding: (theme as any).hero?.padding,
        textAlign: (theme as any).hero?.textAlign
      }}>
        <div style={{
          maxWidth: (theme as any).container?.maxWidth,
          margin: (theme as any).container?.margin
        }}>
          <h1 style={{
            fontSize: (theme as any).sizing?.textSizes?.['4xl'],
            fontWeight: (theme as any).sizing?.fontWeights?.bold,
            marginBottom: (theme as any).sizing?.spacing?.lg,
            lineHeight: (theme as any).typography?.lineHeight
          }}>
            {(theme.content?.about as any)?.heroTitle || 'About Us'}
          </h1>
          <p style={{
            fontSize: (theme as any).sizing?.textSizes?.lg,
            color: (theme as any).typography?.color,
            marginBottom: (theme as any).sizing?.spacing?.xl,
            maxWidth: '800px',
            lineHeight: (theme as any).typography?.lineHeight
          }}>
            {(theme.content?.about as any)?.heroSubtitle || 'Learn about our journey, mission, and the team behind our success'}
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section style={{
        padding: (theme as any).pageSection?.padding,
        backgroundColor: (theme as any).pageSection?.backgroundColor
      }}>
        <div style={{
          maxWidth: (theme as any).container?.maxWidth || '1200px',
          margin: (theme as any).container?.margin || '0 auto'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'center'
          }} className="story-grid">
            <div>
              <h2 style={{
                fontSize: (theme as any).sizing?.textSizes?.['3xl'] || '2rem',
                fontWeight: (theme as any).sizing?.fontWeights?.bold || 'bold',
                marginBottom: '1.5rem',
                color: '#333'
              }}>
                {(theme.content?.about as any)?.storyTitle || 'Our Story'}
              </h2>
              <div style={{
                fontSize: (theme as any).sizing?.textSizes?.lg || '1rem',
                lineHeight: '1.8',
                color: '#666',
                marginBottom: '2rem'
              }}>
                <p style={{ marginBottom: '1.5rem' }}>
                  {(theme.content?.about as any)?.storyParagraph1 || 'Founded in 2020, our company began as a small startup with a big vision: to create the ultimate online shopping destination where quality meets convenience.'}
                </p>
                <p style={{ marginBottom: '1.5rem' }}>
                  {(theme.content?.about as any)?.storyParagraph2 || 'Our team of passionate entrepreneurs and tech enthusiasts worked tirelessly to curate the best products from around the world, ensuring that every item in our catalog meets our strict quality standards.'}
                </p>
                <p>
                  {(theme.content?.about as any)?.storyParagraph3 || 'Today, we serve thousands of customers globally, and we\'re just getting started. Our commitment to excellence and customer satisfaction drives everything we do.'}
                </p>
              </div>
              <Link href={`/${storename}/preview/shop`}>
                <Button variant="primary" size="large">
                  Shop Now
                </Button>
              </Link>
            </div>
            <div style={{
              backgroundColor: (theme as any).pageSection?.backgroundColor || '#f8f9fa',
              borderRadius: '16px',
              padding: '3rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: (theme as any).sizing?.textSizes?.['4xl'] || '3rem',
                marginBottom: '1rem'
              }}>
                🏪
              </div>
              <h3 style={{
                fontSize: (theme as any).sizing?.textSizes?.xl || '1.5rem',
                fontWeight: (theme as any).sizing?.fontWeights?.bold || 'bold',
                marginBottom: '1rem',
                color: '#333'
              }}>
                {(theme.content?.home as any)?.statsCustomers || '10,000+'} Happy Customers
              </h3>
              <p style={{
                color: '#666',
                fontSize: (theme as any).sizing?.textSizes?.lg || '1rem'
              }}>
                Join thousands of satisfied customers who trust {'our store'} for their shopping needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section style={{
        padding: (theme as any).pageSection?.padding,
        backgroundColor: (theme as any).card?.backgroundColor
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: (theme as any).sizing?.spacing?.['3xl']
          }}>
            <h2 style={{
              fontSize: (theme as any).sizing?.textSizes?.['3xl'],
              fontWeight: (theme as any).sizing?.fontWeights?.bold,
              marginBottom: (theme as any).sizing?.spacing?.md,
              color: (theme as any).typography?.color
            }}>
              Our Values
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: (theme as any).sizing?.spacing?.['2xl']
          }}>
            {values.map((value, index) => (
              <div key={index} style={{
                backgroundColor: (theme as any).card?.backgroundColor,
                borderRadius: (theme as any).card?.borderRadius,
                padding: (theme as any).card?.padding,
                textAlign: 'center',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: (theme as any).sizing?.spacing?.md
                }}>
                  {value.icon}
                </div>
                <h3 style={{
                  fontSize: (theme as any).sizing?.textSizes?.xl,
                  fontWeight: (theme as any).sizing?.fontWeights?.bold,
                  marginBottom: (theme as any).sizing?.spacing?.md,
                  color: (theme as any).typography?.color
                }}>
                  {value.title}
                </h3>
                <p style={{
                  color: (theme as any).categoryCard?.descriptionColor,
                  lineHeight: (theme as any).typography?.lineHeight
                }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section style={{
        padding: (theme as any).pageSection?.padding,
        backgroundColor: (theme as any).card?.backgroundColor
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: (theme as any).sizing?.spacing?.['3xl']
          }}>
            <h2 style={{
              fontSize: (theme as any).sizing?.textSizes?.['3xl'],
              fontWeight: (theme as any).sizing?.fontWeights?.bold,
              marginBottom: (theme as any).sizing?.spacing?.md,
              color: (theme as any).typography?.color
            }}>
              {(theme.content?.about as any)?.teamTitle || 'Meet Our Team'}
            </h2>
            <p style={{
              fontSize: (theme as any).sizing?.textSizes?.lg,
              color: (theme as any).categoryCard?.descriptionColor,
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: (theme as any).typography?.lineHeight
            }}>
              {(theme.content?.about as any)?.teamSubtitle || 'The passionate people behind our company who make it all possible'}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: (theme as any).sizing?.spacing?.['2xl']
          }}>
            {teamMembers.map((member: any, index: number) => (
              <div key={index} style={{
                backgroundColor: (theme as any).pageSection?.backgroundColor,
                borderRadius: (theme as any).card?.borderRadius,
                padding: (theme as any).card?.padding,
                textAlign: 'center',
                transition: 'transform 0.3s ease'
              }} className="team-card">
                <div style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  margin: `0 auto ${(theme as any).sizing?.spacing?.lg}`,
                  border: `4px solid ${(theme as any).categoryCard?.titleColor}`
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
                  fontSize: (theme as any).sizing?.textSizes?.xl,
                  fontWeight: (theme as any).sizing?.fontWeights?.bold,
                  marginBottom: (theme as any).sizing?.spacing?.xs,
                  color: (theme as any).typography?.color
                }}>
                  {member.name}
                </h3>
                <p style={{
                  color: (theme as any).categoryCard?.titleColor,
                  fontWeight: (theme as any).sizing?.fontWeights?.semibold,
                  marginBottom: (theme as any).sizing?.spacing?.md
                }}>
                  {member.role}
                </p>
                <p style={{
                  color: (theme as any).categoryCard?.descriptionColor,
                  lineHeight: (theme as any).typography?.lineHeight,
                  fontSize: (theme as any).sizing?.textSizes?.sm
                }}>
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        padding: '6rem 2rem',
        background: (theme as any).hero?.backgroundImage,
        backgroundColor: (theme as any).hero?.backgroundColor,
        color: (theme as any).hero?.color
      }}>
        <div style={{
          maxWidth: (theme as any).container?.maxWidth || '1200px',
          margin: (theme as any).container?.margin || '0 auto'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '3rem',
            textAlign: 'center'
          }}>
            <div>
              <div style={{
                fontSize: (theme as any).sizing?.textSizes?.['3xl'],
                fontWeight: (theme as any).sizing?.fontWeights?.bold,
                marginBottom: '0.5rem'
              }}>
                {(theme.content?.home as any)?.statsDelivered || '10,000+'}
              </div>
              <p style={{
                fontSize: (theme as any).sizing?.textSizes?.lg,
                opacity: '0.9'
              }}>
                {(theme.content?.home as any)?.statsDeliveredLabel || 'Products Delivered'}
              </p>
            </div>
            <div>
              <div style={{
                fontSize: (theme as any).sizing?.textSizes?.['3xl'],
                fontWeight: (theme as any).sizing?.fontWeights?.bold,
                marginBottom: '0.5rem'
              }}>
                {(theme.content?.home as any)?.statsProducts || '500+'}
              </div>
              <p style={{
                fontSize: (theme as any).sizing?.textSizes?.lg,
                opacity: '0.9'
              }}>
                {(theme.content?.home as any)?.statsProductsLabel || 'Products'}
              </p>
            </div>
            <div>
              <div style={{
                fontSize: (theme as any).sizing?.textSizes?.['3xl'],
                fontWeight: (theme as any).sizing?.fontWeights?.bold,
                marginBottom: '0.5rem'
              }}>
                {(theme.content?.home as any)?.statsCountries || '50+'}
              </div>
              <p style={{
                fontSize: (theme as any).sizing?.textSizes?.lg,
                opacity: '0.9'
              }}>
                {(theme.content?.home as any)?.statsCountriesLabel || 'Countries Served'}
              </p>
            </div>
            <div>
              <div style={{
                fontSize: (theme as any).sizing?.textSizes?.['3xl'],
                fontWeight: (theme as any).sizing?.fontWeights?.bold,
                marginBottom: '0.5rem'
              }}>
                {(theme.content?.home as any)?.statsRating || '99%'}
              </div>
              <p style={{
                fontSize: (theme as any).sizing?.textSizes?.lg,
                opacity: '0.9'
              }}>
                {(theme.content?.home as any)?.statsRatingLabel || 'Customer Satisfaction'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '6rem 2rem',
        backgroundColor: 'white',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: (theme as any).sizing?.textSizes?.['3xl'] || '2rem',
            fontWeight: (theme as any).sizing?.fontWeights?.bold || 'bold',
            marginBottom: '1.5rem',
            color: '#333'
          }}>
            Ready to Start Shopping?
          </h2>
          <p style={{
            fontSize: (theme as any).sizing?.textSizes?.lg || '1rem',
            color: '#666',
            marginBottom: '2rem',
            lineHeight: '1.6'
          }}>
            Join thousands of satisfied customers and discover amazing products at {'our store'}.
            Your perfect shopping experience is just a click away!
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link href={`${basePath}/shop`}>
              <Button variant="primary" size="large">
                Browse Products
              </Button>
            </Link>
            <Link href={`${basePath}/categories`}>
              <Button variant="outline" size="large">
                View Categories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .value-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12) !important;
        }
        
        .team-card:hover {
          transform: translateY(-3px);
        }
        
        @media (max-width: 768px) {
          .story-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </div>
  );
}