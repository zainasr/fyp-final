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

  const teamMembers = theme.content?.about?.teamMembers || [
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
      title: theme.content?.about?.missionTitle || 'Our Mission',
      description: theme.content?.about?.missionText || 'To make online shopping accessible, enjoyable, and reliable for everyone.',
      icon: '🎯'
    },
    {
      title: theme.content?.about?.visionTitle || 'Our Vision',
      description: theme.content?.about?.visionText || 'To become the leading e-commerce platform that connects customers with the products they love.',
      icon: '🔮'
    },
    {
      title: theme.content?.about?.valuesTitle || 'Our Values',
      description: theme.content?.about?.valuesText || 'Quality, integrity, customer satisfaction, and innovation drive everything we do.',
      icon: '⭐'
    }
  ];

  return (
    <div style={{
      backgroundColor: theme.pageSection.backgroundColor
    }}>
      {/* Hero Section */}
      <section style={{
        background: theme.hero.backgroundImage,
        color: theme.hero.color,
        padding: theme.hero.padding,
        textAlign: theme.hero.textAlign
      }}>
        <div style={{
          maxWidth: theme.container.maxWidth,
          margin: theme.container.margin
        }}>
          <h1 style={{
            fontSize: theme.sizing.textSizes['4xl'],
            fontWeight: theme.sizing.fontWeights.bold,
            marginBottom: theme.sizing.spacing.lg,
            lineHeight: theme.typography.lineHeight
          }}>
            {theme.content?.about?.heroTitle || 'About Us'}
          </h1>
          <p style={{
            fontSize: theme.sizing.textSizes.xl,
            lineHeight: '1.6',
            opacity: '0.9',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            {theme.content?.about?.heroSubtitle || 'We\'re passionate about bringing you the best products from around the world, with exceptional service and unbeatable prices.'}
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section style={{
        padding: theme.pageSection.padding,
        backgroundColor: 'white'
      }}>
        <div style={{
          maxWidth: theme.container.maxWidth,
          margin: theme.container.margin
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'center'
          }} className="story-grid">
            <div>
              <h2 style={{
                fontSize: theme.sizing.textSizes['3xl'],
                fontWeight: theme.sizing.fontWeights.bold,
                marginBottom: '2rem',
                color: '#333'
              }}>
                {theme.content?.about?.storyTitle || 'Our Story'}
              </h2>
              <div style={{
                fontSize: theme.sizing.textSizes.lg,
                lineHeight: '1.8',
                color: '#666',
                marginBottom: '2rem'
              }}>
                <p style={{ marginBottom: '1.5rem' }}>
                  {theme.content?.about?.storyParagraph1 || 'Founded in 2020, our company began as a small startup with a big vision: to create the ultimate online shopping destination where quality meets convenience.'}
                </p>
                <p style={{ marginBottom: '1.5rem' }}>
                  {theme.content?.about?.storyParagraph2 || 'Our team of passionate entrepreneurs and tech enthusiasts worked tirelessly to curate the best products from around the world, ensuring that every item in our catalog meets our strict quality standards.'}
                </p>
                <p>
                  {theme.content?.about?.storyParagraph3 || 'Today, we serve thousands of customers globally, and we\'re just getting started. Our commitment to excellence and customer satisfaction drives everything we do.'}
                </p>
              </div>
              <Link href={`/${storename}/preview/shop`}>
                <Button variant="primary" size="large">
                  Shop Now
                </Button>
              </Link>
            </div>
            <div style={{
              backgroundColor: theme.pageSection.backgroundColor,
              borderRadius: '16px',
              padding: '3rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: theme.sizing.textSizes['4xl'],
                marginBottom: '1rem'
              }}>
                🏪
              </div>
              <h3 style={{
                fontSize: theme.sizing.textSizes.xl,
                fontWeight: theme.sizing.fontWeights.bold,
                marginBottom: '1rem',
                color: '#333'
              }}>
                {theme.content?.home?.statsCustomers || '10,000+'} Happy Customers
              </h3>
              <p style={{
                color: '#666',
                fontSize: theme.sizing.textSizes.lg
              }}>
                Join thousands of satisfied customers who trust {theme.brand?.logoText || 'our store'} for their shopping needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section style={{
        padding: theme.pageSection.padding,
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{
          maxWidth: theme.container.maxWidth,
          margin: theme.container.margin
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: theme.sizing.spacing['3xl']
          }}>
            <h2 style={{
              fontSize: theme.sizing.textSizes['3xl'],
              fontWeight: theme.sizing.fontWeights.bold,
              marginBottom: theme.sizing.spacing.md,
              color: theme.typography.color
            }}>
              {theme.content?.about?.valuesTitle || 'Our Foundation'}
            </h2>
            <p style={{
              fontSize: theme.sizing.textSizes.lg,
              color: theme.categoryCard.descriptionColor,
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Our mission, vision, and values that guide everything we do and shape the way we serve our customers.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: theme.sizing.spacing['2xl']
          }}>
            {values.map((value, index) => (
              <div key={index} style={{
                backgroundColor: theme.card.backgroundColor,
                borderRadius: theme.card.borderRadius,
                padding: theme.card.padding,
                textAlign: 'center',
                boxShadow: theme.card.boxShadow,
                border: theme.card.border,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }} className="value-card">
                <div style={{
                  fontSize: theme.sizing.textSizes['3xl'],
                  marginBottom: theme.sizing.spacing.md
                }}>
                  {value.icon}
                </div>
                <h3 style={{
                  fontSize: theme.sizing.textSizes.xl,
                  fontWeight: theme.sizing.fontWeights.bold,
                  marginBottom: theme.sizing.spacing.md,
                  color: theme.typography.color
                }}>
                  {value.title}
                </h3>
                <p style={{
                  color: theme.categoryCard.descriptionColor,
                  lineHeight: theme.typography.lineHeight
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
        padding: theme.pageSection.padding,
        backgroundColor: theme.card.backgroundColor
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: theme.sizing.spacing['3xl']
          }}>
            <h2 style={{
              fontSize: theme.sizing.textSizes['3xl'],
              fontWeight: theme.sizing.fontWeights.bold,
              marginBottom: theme.sizing.spacing.md,
              color: theme.typography.color
            }}>
              {theme.content?.about?.teamTitle || 'Meet Our Team'}
            </h2>
            <p style={{
              fontSize: theme.sizing.textSizes.lg,
              color: theme.categoryCard.descriptionColor,
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: theme.typography.lineHeight
            }}>
              {theme.content?.about?.teamSubtitle || 'The passionate people behind our company who make it all possible'}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: theme.sizing.spacing['2xl']
          }}>
            {teamMembers.map((member, index) => (
              <div key={index} style={{
                backgroundColor: theme.pageSection.backgroundColor,
                borderRadius: theme.card.borderRadius,
                padding: theme.card.padding,
                textAlign: 'center',
                transition: 'transform 0.3s ease'
              }} className="team-card">
                <div style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  margin: `0 auto ${theme.sizing.spacing.lg}`,
                  border: `4px solid ${theme.categoryCard.titleColor}`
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
                  fontSize: theme.sizing.textSizes.xl,
                  fontWeight: theme.sizing.fontWeights.bold,
                  marginBottom: theme.sizing.spacing.xs,
                  color: theme.typography.color
                }}>
                  {member.name}
                </h3>
                <p style={{
                  color: theme.categoryCard.titleColor,
                  fontWeight: theme.sizing.fontWeights.semibold,
                  marginBottom: theme.sizing.spacing.md
                }}>
                  {member.role}
                </p>
                <p style={{
                  color: theme.categoryCard.descriptionColor,
                  lineHeight: theme.typography.lineHeight,
                  fontSize: theme.sizing.textSizes.sm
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
        background: theme.hero.backgroundImage,
        backgroundColor: theme.hero.backgroundColor,
        color: theme.hero.color
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '3rem',
            textAlign: 'center'
          }}>
            <div>
              <div style={{
                fontSize: theme.sizing.textSizes['3xl'],
                fontWeight: theme.sizing.fontWeights.bold,
                marginBottom: '0.5rem'
              }}>
                {theme.content?.home?.statsCustomers || '10K+'}
              </div>
              <p style={{
                fontSize: theme.sizing.textSizes.lg,
                opacity: '0.9'
              }}>
                {theme.content?.home?.statsCustomersLabel || 'Happy Customers'}
              </p>
            </div>
            <div>
              <div style={{
                fontSize: theme.sizing.textSizes['3xl'],
                fontWeight: theme.sizing.fontWeights.bold,
                marginBottom: '0.5rem'
              }}>
                {theme.content?.home?.statsProducts || '500+'}
              </div>
              <p style={{
                fontSize: theme.sizing.textSizes.lg,
                opacity: '0.9'
              }}>
                {theme.content?.home?.statsProductsLabel || 'Products'}
              </p>
            </div>
            <div>
              <div style={{
                fontSize: theme.sizing.textSizes['3xl'],
                fontWeight: theme.sizing.fontWeights.bold,
                marginBottom: '0.5rem'
              }}>
                {theme.content?.home?.statsCountries || '50+'}
              </div>
              <p style={{
                fontSize: theme.sizing.textSizes.lg,
                opacity: '0.9'
              }}>
                {theme.content?.home?.statsCountriesLabel || 'Countries Served'}
              </p>
            </div>
            <div>
              <div style={{
                fontSize: theme.sizing.textSizes['3xl'],
                fontWeight: theme.sizing.fontWeights.bold,
                marginBottom: '0.5rem'
              }}>
                {theme.content?.home?.statsRating || '99%'}
              </div>
              <p style={{
                fontSize: theme.sizing.textSizes.lg,
                opacity: '0.9'
              }}>
                {theme.content?.home?.statsRatingLabel || 'Customer Satisfaction'}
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
            fontSize: theme.sizing.textSizes['3xl'],
            fontWeight: theme.sizing.fontWeights.bold,
            marginBottom: '1.5rem',
            color: '#333'
          }}>
            Ready to Start Shopping?
          </h2>
          <p style={{
            fontSize: theme.sizing.textSizes.lg,
            color: '#666',
            marginBottom: '2rem',
            lineHeight: '1.6'
          }}>
            Join thousands of satisfied customers and discover amazing products at {theme.brand?.logoText || 'our store'}.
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