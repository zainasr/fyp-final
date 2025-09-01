'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getFeaturedProducts } from '../../data/products';
import { categories } from '../../data/categories';
import { useTheme } from '../../context/ThemeContext';
import ProductCard from '../../components/ProductCard';
import Button from '../../components/Button';

function PreviewHomeContent() {
  const { theme, hasCustomTheme, setCustomTheme } = useTheme();
  const searchParams = useSearchParams();
  const storeName = searchParams.get('store');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [storeTheme, setStoreTheme] = useState<any>(null);
  const featuredProducts = getFeaturedProducts();

  useEffect(() => {
    if (storeName) {
      fetchStoreTheme(storeName);
    }
  }, [storeName]);

  const fetchStoreTheme = async (name: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/stores/by-name/${name}`);
      
      if (response.ok) {
        const data = await response.json();
        
        if (data.store.theme_data) {
          const themeData = JSON.parse(data.store.theme_data);
          setStoreTheme(themeData);
          setCustomTheme(themeData);
        }
      } else if (response.status === 404) {
        setError(`Store "${name}" not found`);
      } else {
        setError('Failed to load store theme');
      }
    } catch (error) {
      console.error('Error fetching store theme:', error);
      setError('Network error while loading store theme');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{
          textAlign: 'center',
          color: '#6b7280'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e5e7eb',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          Loading store theme...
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

  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
        fontFamily: 'Inter, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
        }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#dc3545' }}>Error</h1>
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>{error}</p>
          <a href="/create-store" style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#007bff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '600'
          }}>Create Theme</a>
        </div>
      </div>
    );
  }

  if (!hasCustomTheme && !storeName) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
        fontFamily: 'Inter, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
        }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#333' }}>No Custom Theme Available</h1>
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>Please create a custom theme first to view the preview, or specify a store name in the URL.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/create-store" style={{
              display: 'inline-block',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#007bff',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '600'
            }}>Create Theme</a>
            <a href="/dashboard" style={{
              display: 'inline-block',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#6c757d',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '600'
            }}>View Dashboard</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: theme.hero.backgroundImage,
        backgroundColor: theme.hero.backgroundColor,
        minHeight: theme.hero.minHeight,
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: theme.hero.padding,
        color: theme.hero.color
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        
        <div style={{
          maxWidth: theme.container.maxWidth,
          margin: theme.container.margin,
          padding: theme.container.padding,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: theme.sizing.spacing['3xl'],
          alignItems: 'center',
          position: 'relative' as const,
          zIndex: 1
        }} className="hero-grid">
          {/* Left Content */}
          <div style={{
            color: theme.hero.color
          }}>
            <div style={{
              display: 'inline-block',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              padding: '0.5rem 1rem',
              borderRadius: '50px',
              fontSize: theme.sizing.textSizes.sm,
              fontWeight: theme.sizing.fontWeights.semibold,
              marginBottom: '2rem',
              backdropFilter: 'blur(10px)'
            }}>
              ✨ New Collection Available
            </div>
            
            <h1 style={{
              fontSize: theme.sizing.textSizes.heroTitle,
              fontWeight: theme.sizing.fontWeights.extrabold,
              lineHeight: '1.1',
              marginBottom: theme.sizing.spacing.lg,
              background: 'linear-gradient(45deg, #ffffff, #e0e7ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {theme.content.home.heroTitle}
            </h1>
            
            <p style={{
              fontSize: theme.sizing.textSizes.heroSubtitle,
              lineHeight: '1.7',
              marginBottom: theme.sizing.spacing['2xl'],
              opacity: '0.9',
              maxWidth: '500px'
            }}>
              {theme.content.home.heroDescription}
            </p>
            
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '3rem'
            }}>
              <Link href="/preview/shop">
                 <div style={{
                   boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                   borderRadius: '50px',
                   display: 'inline-block'
                 }}>
                   <Button variant="primary" size="large" styles={{
                     ...theme.button,
                     backgroundColor: 'white',
                     color: '#667eea',
                     border: 'none',
                     padding: '1rem 2rem',
                     fontSize: theme.sizing.textSizes.lg,
                     fontWeight: theme.sizing.fontWeights.semibold,
                     borderRadius: '50px',
                     transition: 'all 0.3s ease'
                   }}>
                     🛍️ Shop Now
                   </Button>
                 </div>
               </Link>
              <Link href="/preview/categories">
                 <div style={{
                   backdropFilter: 'blur(10px)',
                   borderRadius: '50px',
                   display: 'inline-block'
                 }}>
                   <Button variant="outline" size="large" styles={{
                     ...theme.button,
                     backgroundColor: 'rgba(255, 255, 255, 0.1)',
                     color: 'white',
                     border: '2px solid rgba(255, 255, 255, 0.3)',
                     padding: '1rem 2rem',
                     fontSize: theme.sizing.textSizes.lg,
                     fontWeight: theme.sizing.fontWeights.semibold,
                     borderRadius: '50px',
                     transition: 'all 0.3s ease'
                   }}>
                     📂 Browse Categories
                   </Button>
                 </div>
               </Link>
            </div>
            
            {/* Stats */}
            <div style={{
              display: 'flex',
              gap: '2rem',
              flexWrap: 'wrap'
            }}>
              <div>
                <div style={{
                  fontSize: theme.sizing.textSizes['2xl'],
                  fontWeight: theme.sizing.fontWeights.bold,
                  marginBottom: '0.25rem'
                }}>
                  {theme.content.home.statsCustomers}
                </div>
                <div style={{
                  fontSize: theme.sizing.textSizes.sm,
                  opacity: '0.8'
                }}>
                  {theme.content.home.statsCustomersLabel}
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: theme.sizing.textSizes['2xl'],
                  fontWeight: theme.sizing.fontWeights.bold,
                  marginBottom: '0.25rem'
                }}>
                  {theme.content.home.statsProducts}
                </div>
                <div style={{
                  fontSize: theme.sizing.textSizes.sm,
                  opacity: '0.8'
                }}>
                  {theme.content.home.statsProductsLabel}
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: theme.sizing.textSizes['2xl'],
                  fontWeight: theme.sizing.fontWeights.bold,
                  marginBottom: '0.25rem'
                }}>
                  {theme.content.home.statsCountries}
                </div>
                <div style={{
                  fontSize: theme.sizing.textSizes.sm,
                  opacity: '0.8'
                }}>
                  {theme.content.home.statsCountriesLabel}
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Image */}
          <div style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            {/* Main Image Container */}
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '500px',
              height: '600px',
              background: 'linear-gradient(45deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
              borderRadius: '30px',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)'
            }}>
              {/* Placeholder for actual image */}
              <div style={{
                width: '80%',
                height: '80%',
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: theme.sizing.textSizes['4xl'],
                color: 'white',
                fontWeight: theme.sizing.fontWeights.bold,
                textAlign: 'center',
                lineHeight: '1.2'
              }}>
                🛍️
                <br />
                <span style={{
                  fontSize: theme.sizing.textSizes.xl,
                  fontWeight: theme.sizing.fontWeights.semibold
                }}>
                  Premium
                  <br />
                  Shopping
                </span>
              </div>
              
              {/* Floating Elements */}
              <div style={{
                position: 'absolute',
                top: '10%',
                right: '-10%',
                width: '80px',
                height: '80px',
                background: 'linear-gradient(45deg, #fbbf24, #f59e0b)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: theme.sizing.textSizes['2xl'],
                animation: 'float 3s ease-in-out infinite'
              }}>
                ⭐
              </div>
              
              <div style={{
                position: 'absolute',
                bottom: '15%',
                left: '-10%',
                width: '60px',
                height: '60px',
                background: 'linear-gradient(45deg, #10b981, #059669)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: theme.sizing.textSizes.xl,
                animation: 'float 4s ease-in-out infinite reverse'
              }}>
                💎
              </div>
              
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '-15%',
                width: '100px',
                height: '40px',
                background: 'rgba(255, 255, 255, 0.9)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: theme.sizing.textSizes.sm,
                fontWeight: theme.sizing.fontWeights.semibold,
                color: '#667eea',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                animation: 'float 5s ease-in-out infinite'
              }}>
                Free Shipping
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{
        padding: theme.pageSection.padding,
        background: theme.pageSection.background,
        backgroundColor: theme.pageSection.backgroundColor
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
              fontSize: theme.sizing.textSizes['4xl'],
              fontWeight: theme.sizing.fontWeights.extrabold,
              marginBottom: theme.sizing.spacing.md,
              background: theme.hero.backgroundImage,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Shop by Category
            </h2>
            <p style={{
              fontSize: theme.sizing.textSizes.xl,
              color: theme.categoryCard.descriptionColor,
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: theme.typography.lineHeight
            }}>
              Discover our carefully curated collections designed to meet all your lifestyle needs
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            {categories.slice(0, 6).map((category, index) => {
              const colors = [
                'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
              ];
              const categoryColor = colors[index % colors.length];
              
              return (
              <Link key={category.name} href={`/preview/shop?category=${category.name.toLowerCase()}`}>
                <div style={{
                  background: theme.categoryCard.backgroundColor,
                  borderRadius: theme.categoryCard.borderRadius,
                  padding: theme.categoryCard.padding,
                  textAlign: 'center',
                  boxShadow: theme.categoryCard.boxShadow,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: theme.categoryCard.border,
                  position: 'relative',
                  overflow: 'hidden'
                }} className="category-card">
                  {/* Background Gradient */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: categoryColor
                  }}></div>
                  
                  {/* Category Image */}
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    margin: '0 auto 1.5rem',
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                    overflow: 'hidden'
                  }}>
                    <img 
                      src={category.image} 
                      alt={category.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                  
                  {/* Content */}
                  <h3 style={{
                    fontSize: theme.sizing.textSizes.xl,
                    fontWeight: theme.sizing.fontWeights.bold,
                    marginBottom: theme.sizing.spacing.sm,
                    color: theme.categoryCard.titleColor
                  }}>
                    {category.name}
                  </h3>
                  
                  <p style={{
                    color: theme.categoryCard.descriptionColor,
                    marginBottom: theme.sizing.spacing.md,
                    lineHeight: theme.typography.lineHeight
                  }}>
                    {category.description}
                  </p>
                  
                  <div style={{
                    display: 'inline-block',
                    background: 'rgba(102, 126, 234, 0.1)',
                    color: '#667eea',
                    padding: '0.5rem 1rem',
                    borderRadius: '50px',
                    fontSize: theme.sizing.textSizes.sm,
                    fontWeight: theme.sizing.fontWeights.semibold
                  }}>
                    Explore Now
                  </div>
                </div>
              </Link>
              );
            })}
          </div>
          
          <div style={{
             textAlign: 'center'
           }}>
             <Link href="/preview/categories">
               <div style={{
                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                 borderRadius: '50px',
                 display: 'inline-block'
               }}>
                 <Button variant="primary" size="large" styles={{
                   ...theme.button,
                   backgroundColor: 'transparent',
                   border: 'none',
                   padding: '1rem 2rem',
                   fontSize: theme.sizing.textSizes.lg,
                   fontWeight: theme.sizing.fontWeights.semibold,
                   borderRadius: '50px',
                   color: 'white'
                 }}>
                   View All Categories
                 </Button>
               </div>
             </Link>
           </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section style={{
        padding: theme.pageSection.padding,
        backgroundColor: theme.pageSection.backgroundColor
      }}>
        <div style={{
          maxWidth: theme.container.maxWidth,
          margin: theme.container.margin
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <h2 style={{
              fontSize: theme.sizing.textSizes['4xl'],
              fontWeight: theme.sizing.fontWeights.extrabold,
              marginBottom: theme.sizing.spacing.md,
              background: theme.hero.backgroundImage,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {theme.content.home.featuredTitle}
            </h2>
            <p style={{
              fontSize: theme.sizing.textSizes.xl,
              color: theme.categoryCard.descriptionColor,
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: theme.typography.lineHeight
            }}>
              {theme.content.home.featuredSubtitle}
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: theme.pageSection.padding,
        background: theme.pageSection.background,
        backgroundColor: theme.pageSection.backgroundColor
      }}>
        <div style={{
          maxWidth: theme.container.maxWidth,
          margin: theme.container.margin
        }}>
          <h2 style={{
            fontSize: theme.sizing.textSizes['4xl'],
            fontWeight: theme.sizing.fontWeights.extrabold,
            textAlign: 'center',
            marginBottom: theme.sizing.spacing['3xl'],
            background: theme.hero.backgroundImage,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Why Choose ShopHub?
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{
              textAlign: 'center',
              padding: theme.card.padding,
              background: theme.card.backgroundColor,
              borderRadius: theme.card.borderRadius,
              boxShadow: theme.card.boxShadow,
              border: theme.card.border
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                backgroundColor: '#007bff',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'white',
                fontSize: theme.sizing.textSizes.xl
              }}>
                🚚
              </div>
              <h3 style={{
                fontSize: theme.sizing.textSizes.xl,
                fontWeight: theme.sizing.fontWeights.semibold,
                marginBottom: theme.sizing.spacing.sm,
                color: theme.feature.titleColor
              }}>
                Free Shipping
              </h3>
              <p style={{
                color: theme.feature.descriptionColor,
                lineHeight: theme.typography.lineHeight
              }}>
                Free shipping on all orders over $50. Fast and reliable delivery to your doorstep.
              </p>
            </div>
            
            <div style={{
              textAlign: 'center',
              padding: theme.card.padding,
              background: theme.card.backgroundColor,
              borderRadius: theme.card.borderRadius,
              boxShadow: theme.card.boxShadow,
              border: theme.card.border
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                backgroundColor: '#28a745',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'white',
                fontSize: theme.sizing.textSizes.xl
              }}>
                🔒
              </div>
              <h3 style={{
                fontSize: theme.sizing.textSizes.xl,
                fontWeight: theme.sizing.fontWeights.semibold,
                marginBottom: theme.sizing.spacing.sm,
                color: theme.feature.titleColor
              }}>
                Secure Payment
              </h3>
              <p style={{
                color: theme.feature.descriptionColor,
                lineHeight: theme.typography.lineHeight
              }}>
                Your payment information is encrypted and secure. We support all major payment methods.
              </p>
            </div>
            
            <div style={{
              textAlign: 'center',
              padding: theme.card.padding,
              background: theme.card.backgroundColor,
              borderRadius: theme.card.borderRadius,
              boxShadow: theme.card.boxShadow,
              border: theme.card.border
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                backgroundColor: '#ffc107',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'white',
                fontSize: theme.sizing.textSizes.xl
              }}>
                ⭐
              </div>
              <h3 style={{
                fontSize: theme.sizing.textSizes.xl,
                fontWeight: theme.sizing.fontWeights.semibold,
                marginBottom: theme.sizing.spacing.sm,
                color: theme.feature.titleColor
              }}>
                Quality Products
              </h3>
              <p style={{
                color: theme.feature.descriptionColor,
                lineHeight: theme.typography.lineHeight
              }}>
                We carefully curate our products to ensure the highest quality and customer satisfaction.
              </p>
            </div>
            
            <div style={{
              textAlign: 'center',
              padding: theme.card.padding,
              background: theme.card.backgroundColor,
              borderRadius: theme.card.borderRadius,
              boxShadow: theme.card.boxShadow,
              border: theme.card.border
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                backgroundColor: '#17a2b8',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'white',
                fontSize: theme.sizing.textSizes.xl
              }}>
                💬
              </div>
              <h3 style={{
                fontSize: theme.sizing.textSizes.xl,
                fontWeight: theme.sizing.fontWeights.semibold,
                marginBottom: theme.sizing.spacing.sm,
                color: theme.feature.titleColor
              }}>
                24/7 Support
              </h3>
              <p style={{
                color: theme.feature.descriptionColor,
                lineHeight: theme.typography.lineHeight
              }}>
                Our customer support team is available 24/7 to help you with any questions or concerns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section style={{
        padding: theme.pageSection.padding,
        background: theme.hero.backgroundImage,
        backgroundColor: theme.hero.backgroundColor,
        color: theme.hero.color
      }}>
        <div style={{
          maxWidth: theme.container.maxWidth,
          margin: theme.container.margin,
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: theme.sizing.textSizes['3xl'],
            fontWeight: theme.sizing.fontWeights.bold,
            marginBottom: theme.sizing.spacing.md
          }}>
            Stay Updated
          </h2>
          <p style={{
            fontSize: theme.sizing.textSizes.lg,
            marginBottom: theme.sizing.spacing.xl,
            opacity: '0.9'
          }}>
            Subscribe to our newsletter for the latest updates and exclusive offers.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            maxWidth: '400px',
            margin: '0 auto'
          }}>
            <input 
              type="email" 
              placeholder="Enter your email"
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                borderRadius: '50px',
                border: 'none',
                fontSize: theme.sizing.textSizes.base
              }}
            />
            <Button variant="primary" styles={{
              ...theme.button,
              backgroundColor: 'white',
              color: '#667eea',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '50px',
              fontWeight: theme.sizing.fontWeights.semibold
            }}>
              Subscribe
            </Button>
          </div>
        </div>
      </section>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            text-align: center !important;
          }
          
          .hero-grid > div:first-child {
            order: 2 !important;
          }
          
          .hero-grid > div:last-child {
            order: 1 !important;
            margin-bottom: 2rem !important;
          }
          
          .hero-grid h1 {
            font-size: 2.5rem !important;
            text-align: center !important;
          }
          
          .hero-grid p {
            font-size: 1.1rem !important;
            text-align: center !important;
            margin: 0 auto 2rem auto !important;
          }
          
          .hero-grid > div:first-child > div:nth-child(4) {
            justify-content: center !important;
            flex-wrap: wrap !important;
          }
          
          .hero-grid > div:first-child > div:last-child {
            justify-content: center !important;
            flex-wrap: wrap !important;
          }
          
          .hero-grid > div:last-child > div {
            max-width: 400px !important;
            height: 400px !important;
            margin: 0 auto !important;
          }
        }
        
        @media (max-width: 480px) {
          .hero-grid {
            gap: 1.5rem !important;
            padding: 1rem !important;
          }
          
          .hero-grid h1 {
            font-size: 2rem !important;
            line-height: 1.2 !important;
          }
          
          .hero-grid p {
            font-size: 1rem !important;
            padding: 0 1rem !important;
          }
          
          .hero-grid > div:first-child > div:nth-child(4) {
            flex-direction: column !important;
            align-items: center !important;
            gap: 1rem !important;
          }
          
          .hero-grid > div:first-child > div:last-child {
            flex-direction: column !important;
            align-items: center !important;
            gap: 1rem !important;
            text-align: center !important;
          }
          
          .hero-grid > div:last-child > div {
            max-width: 300px !important;
            height: 300px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default function PreviewHome() {
  return (
    <Suspense fallback={
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{
          textAlign: 'center',
          color: '#6b7280'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e5e7eb',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          Loading preview...
        </div>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    }>
      <PreviewHomeContent />
    </Suspense>
  );
}








