'use client';

import React from 'react';
import Link from 'next/link';
import { defaultTheme } from '../../config/defaultTheme';
import Button from '../../components/Button';

export default function About() {
  const { teamMembers, teamTitle, teamSubtitle } = defaultTheme.content.about;

  const values = [
    {
      title: 'Quality First',
      description: 'We carefully select every product to ensure the highest quality standards.',
      icon: '⭐'
    },
    {
      title: 'Customer Focused',
      description: 'Our customers are at the heart of everything we do.',
      icon: '❤️'
    },
    {
      title: 'Innovation',
      description: 'We continuously innovate to provide the best shopping experience.',
      icon: '💡'
    },
    {
      title: 'Sustainability',
      description: 'We are committed to sustainable practices and eco-friendly products.',
      icon: '🌱'
    }
  ];

  return (
    <div style={{
      backgroundColor: '#f8f9fa'
    }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '6rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h1 style={{
            fontSize: defaultTheme.sizing.textSizes['4xl'],
            fontWeight: defaultTheme.sizing.fontWeights.bold,
            marginBottom: '1.5rem',
            lineHeight: '1.2'
          }}>
            {defaultTheme.content.about.heroTitle}
          </h1>
          <p style={{
            fontSize: defaultTheme.sizing.textSizes.lg,
            lineHeight: '1.6',
            opacity: '0.9',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            {defaultTheme.content.about.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section style={{
        padding: '6rem 2rem',
        backgroundColor: 'white'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'center'
          }} className="story-grid">
            <div>
              <h2 style={{
                fontSize: defaultTheme.sizing.textSizes['3xl'],
                fontWeight: defaultTheme.sizing.fontWeights.bold,
                marginBottom: '2rem',
                color: '#333'
              }}>
                {defaultTheme.content.about.storyTitle}
              </h2>
              <div style={{
                fontSize: defaultTheme.sizing.textSizes.lg,
                lineHeight: '1.8',
                color: '#666',
                marginBottom: '2rem'
              }}>
                <p style={{ marginBottom: '1.5rem' }}>
                  {defaultTheme.content.about.storyParagraph1}
                </p>
                <p style={{ marginBottom: '1.5rem' }}>
                  {defaultTheme.content.about.storyParagraph2}
                </p>
                <p>
                  {defaultTheme.content.about.storyParagraph3}
                </p>
              </div>
              <Link href="/shop">
                <Button variant="primary" size="large">
                  Shop Now
                </Button>
              </Link>
            </div>
            <div style={{
              backgroundColor: '#f8f9fa',
              borderRadius: '16px',
              padding: '3rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: defaultTheme.sizing.textSizes['4xl'],
                marginBottom: '1rem'
              }}>
                🏪
              </div>
              <h3 style={{
                fontSize: defaultTheme.sizing.textSizes.xl,
                fontWeight: defaultTheme.sizing.fontWeights.bold,
                marginBottom: '1rem',
                color: '#333'
              }}>
                10,000+ Happy Customers
              </h3>
              <p style={{
                color: '#666',
                fontSize: defaultTheme.sizing.textSizes.lg
              }}>
                Join thousands of satisfied customers who trust ShopHub for their shopping needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section style={{
        padding: '6rem 2rem',
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <h2 style={{
              fontSize: defaultTheme.sizing.textSizes['3xl'],
              fontWeight: defaultTheme.sizing.fontWeights.bold,
              marginBottom: '1rem',
              color: '#333'
            }}>
              Our Values
            </h2>
            <p style={{
              fontSize: defaultTheme.sizing.textSizes.lg,
              color: '#666',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              These core values guide everything we do and shape the way we serve our customers.
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {values.map((value, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }} className="value-card">
                <div style={{
                  fontSize: defaultTheme.sizing.textSizes['3xl'],
                  marginBottom: '1rem'
                }}>
                  {value.icon}
                </div>
                <h3 style={{
                  fontSize: defaultTheme.sizing.textSizes.xl,
                  fontWeight: defaultTheme.sizing.fontWeights.bold,
                  marginBottom: '1rem',
                  color: '#333'
                }}>
                  {value.title}
                </h3>
                <p style={{
                  color: '#666',
                  lineHeight: '1.6'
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
        padding: '6rem 2rem',
        backgroundColor: 'white'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <h2 style={{
              fontSize: defaultTheme.sizing.textSizes['3xl'],
              fontWeight: defaultTheme.sizing.fontWeights.bold,
              marginBottom: '1rem',
              color: '#333'
            }}>
              {teamTitle}
            </h2>
            <p style={{
              fontSize: defaultTheme.sizing.textSizes.lg,
              color: '#666',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              {teamSubtitle}
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {teamMembers.map((member, index) => (
              <div key={index} style={{
                backgroundColor: '#f8f9fa',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center',
                transition: 'transform 0.3s ease'
              }} className="team-card">
                <div style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  margin: '0 auto 1.5rem',
                  border: '4px solid #007bff'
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
                  fontSize: defaultTheme.sizing.textSizes.xl,
                  fontWeight: defaultTheme.sizing.fontWeights.bold,
                  marginBottom: '0.5rem',
                  color: '#333'
                }}>
                  {member.name}
                </h3>
                <p style={{
                  color: '#007bff',
                  fontWeight: defaultTheme.sizing.fontWeights.semibold,
                  marginBottom: '1rem'
                }}>
                  {member.role}
                </p>
                <p style={{
                  color: '#666',
                  lineHeight: '1.6',
                  fontSize: defaultTheme.sizing.textSizes.sm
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
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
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
                fontSize: defaultTheme.sizing.textSizes['3xl'],
                fontWeight: defaultTheme.sizing.fontWeights.bold,
                marginBottom: '0.5rem'
              }}>
                10K+
              </div>
              <p style={{
                fontSize: defaultTheme.sizing.textSizes.lg,
                opacity: '0.9'
              }}>
                Happy Customers
              </p>
            </div>
            <div>
              <div style={{
                fontSize: defaultTheme.sizing.textSizes['3xl'],
                fontWeight: defaultTheme.sizing.fontWeights.bold,
                marginBottom: '0.5rem'
              }}>
                500+
              </div>
              <p style={{
                fontSize: defaultTheme.sizing.textSizes.lg,
                opacity: '0.9'
              }}>
                Products
              </p>
            </div>
            <div>
              <div style={{
                fontSize: defaultTheme.sizing.textSizes['3xl'],
                fontWeight: defaultTheme.sizing.fontWeights.bold,
                marginBottom: '0.5rem'
              }}>
                50+
              </div>
              <p style={{
                fontSize: defaultTheme.sizing.textSizes.lg,
                opacity: '0.9'
              }}>
                Countries Served
              </p>
            </div>
            <div>
              <div style={{
                fontSize: defaultTheme.sizing.textSizes['3xl'],
                fontWeight: defaultTheme.sizing.fontWeights.bold,
                marginBottom: '0.5rem'
              }}>
                99%
              </div>
              <p style={{
                fontSize: defaultTheme.sizing.textSizes.lg,
                opacity: '0.9'
              }}>
                Customer Satisfaction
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
            fontSize: defaultTheme.sizing.textSizes['3xl'],
            fontWeight: defaultTheme.sizing.fontWeights.bold,
            marginBottom: '1.5rem',
            color: '#333'
          }}>
            Ready to Start Shopping?
          </h2>
          <p style={{
            fontSize: defaultTheme.sizing.textSizes.lg,
            color: '#666',
            marginBottom: '2rem',
            lineHeight: '1.6'
          }}>
            Join thousands of satisfied customers and discover amazing products at unbeatable prices. 
            Your perfect shopping experience is just a click away!
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link href="/shop">
              <Button variant="primary" size="large">
                Browse Products
              </Button>
            </Link>
            <Link href="/categories">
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