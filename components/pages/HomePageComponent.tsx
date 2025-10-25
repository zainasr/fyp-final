'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { usePreviewTheme } from '../../context/PreviewThemeProvider';
import ProductCard from '../ProductCard';
import ProductCardSkeleton from '../ProductCardSkeleton';
import CategoryCardSkeleton from '../CategoryCardSkeleton';
import Button from '../Button';
import { defaultTheme } from '../../config/defaultTheme';

export default function HomePageComponent() {
  const { theme, loading, error } = usePreviewTheme();
  const params = useParams();
  const storeName = params.storename as string;
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  // Helper functions to get styles from different theme structures
  const getHero = () => {
    return (theme as any)?.hero || defaultTheme.hero;
  };

  const getContainer = () => {
    if (theme && 'layout' in theme) {
      return theme.layout.container;
    }
    return (theme as any)?.container || defaultTheme.container;
  };

  const getSizing = () => {
    if (theme && 'sizing' in theme) {
      return theme.sizing;
    }
    return (theme as any)?.sizing || defaultTheme.sizing;
  };

  const getTypography = () => {
    if (theme && 'visuals' in theme && 'typography' in theme.visuals) {
      return theme.visuals.typography;
    }
    return (theme as any)?.typography || defaultTheme.typography;
  };

  const getCardStyles = () => {
    if (theme && 'components' in theme) {
      return theme.components.card;
    }
    return (theme as any)?.card || defaultTheme.card;
  };

  const getCategoryCard = () => {
    return (theme as any)?.categoryCard || defaultTheme.categoryCard;
  };

  const getButton = () => {
    if (theme && 'components' in theme) {
      return theme.components.button;
    }
    return (theme as any)?.button || defaultTheme.button;
  };

  const getPageSection = () => {
    return (theme as any)?.pageSection || defaultTheme.pageSection;
  };

  const getProductGrid = () => {
    return (theme as any)?.productGrid || defaultTheme.productGrid;
  };

  const getContent = () => {
    return (theme as any)?.content || defaultTheme.content;
  };

  const getFeature = () => {
    return (theme as any)?.feature || defaultTheme.feature;
  };

  // Get all style objects using helper functions
  const hero = theme ? getHero() : defaultTheme.hero;
  const container = theme ? getContainer() : defaultTheme.container;
  const sizing = theme ? getSizing() : defaultTheme.sizing;
  const typography = theme ? getTypography() : defaultTheme.typography;
  const cardStyles = theme ? getCardStyles() : defaultTheme.card;
  const categoryCard = theme ? getCategoryCard() : defaultTheme.categoryCard;
  const buttonStyles = theme ? getButton() : defaultTheme.button;
  const pageSection = theme ? getPageSection() : defaultTheme.pageSection;
  const productGrid = theme ? getProductGrid() : defaultTheme.productGrid;
  const content = theme ? getContent() : defaultTheme.content;
  const feature = theme ? getFeature() : defaultTheme.feature;

  useEffect(() => {
    const fetchData = async () => {
      if (!storeName) return;
      
      try {
        setDataLoading(true);
        
        // Fetch categories
        const categoriesResponse = await fetch(`/api/stores/by-name/${storeName}/categories`);
        const categoriesData = await categoriesResponse.json();
        
        // Fetch featured products (limit to 6)
        const productsResponse = await fetch(`/api/stores/by-name/${storeName}/products?featured=true&limit=6`);
        const productsData = await productsResponse.json();
        
        if (categoriesData.success) {
          setCategories(categoriesData.categories);
        }
        
        if (productsData.success) {
          setFeaturedProducts(productsData.products);
        }
        
        setDataLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setDataError(err instanceof Error ? err.message : 'Failed to fetch data');
        setDataLoading(false);
      }
    };
    
    fetchData();
  }, [storeName]);

  // Only show main loading spinner when theme is loading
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

  if (error || dataError) {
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
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>{error || dataError}</p>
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

  if (!theme || error) {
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
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>This store doesn't have a custom theme yet.</p>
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
        background: hero.backgroundImage,
        backgroundColor: hero.backgroundColor,
        minHeight: sizing?.heights?.hero || defaultTheme.sizing.heights.hero,
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: hero.padding,
        color: hero.color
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
          maxWidth: container.maxWidth,
          margin: container.margin,
          padding: container.padding,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: sizing.spacing['3xl'],
          alignItems: 'center',
          position: 'relative' as const,
          zIndex: 1
        }} className="hero-grid">
          {/* Left Content */}
          <div style={{
            color: hero.color
          }}>
            <div style={{
              display: 'inline-block',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              padding: '0.5rem 1rem',
              borderRadius: '50px',
              fontSize: sizing.textSizes.sm,
              fontWeight: sizing.fontWeights.semibold,
              marginBottom: '2rem',
              backdropFilter: 'blur(10px)'
            }}>
              ✨ New Collection Available
            </div>
            
            <h1 style={{
              fontSize: sizing.textSizes.heroTitle,
              fontWeight: sizing.fontWeights.extrabold,
              lineHeight: '1.1',
              marginBottom: sizing.spacing.lg,
              background: 'linear-gradient(45deg, #ffffff, #e0e7ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {content.home.heroTitle}
            </h1>
            
            <p style={{
              fontSize: sizing.textSizes.heroSubtitle,
              lineHeight: '1.7',
              marginBottom: sizing.spacing['2xl'],
              opacity: '0.9',
              maxWidth: '500px'
            }}>
              {content.home.heroDescription}
            </p>
            
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '3rem'
            }}>
              <Link href={`/${storeName}/preview/shop`}>
                 <div style={{
                   boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                   borderRadius: buttonStyles.borderRadius,
                   display: 'inline-block'
                 }}>
                   <Button variant="primary" size="large" styles={{
                     ...(theme as any).button,
                     backgroundColor: 'white',
                     color: '#667eea',
                     border: buttonStyles.border,
                     padding: buttonStyles.padding,
                     fontSize: buttonStyles.fontSize,
                     fontWeight: buttonStyles.fontWeight,
                     borderRadius: buttonStyles.borderRadius,
                     transition: buttonStyles.transition
                   }}>
                     🛍️ Shop Now
                   </Button>
                 </div>
               </Link>
              <Link href={`/${storeName}/preview/categories`}>
                 <div style={{
                   backdropFilter: 'blur(10px)',
                   borderRadius: buttonStyles.borderRadius,
                   display: 'inline-block'
                 }}>
                   <Button variant="outline" size="large" styles={{
                     ...(theme as any).button,
                     backgroundColor: 'rgba(255, 255, 255, 0.1)',
                     color: 'white',
                     border: `2px solid rgba(255, 255, 255, 0.3)`,
                     padding: buttonStyles.padding,
                     fontSize: buttonStyles.fontSize,
                     fontWeight: buttonStyles.fontWeight,
                     borderRadius: buttonStyles.borderRadius,
                     transition: buttonStyles.transition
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
                  fontSize: sizing.textSizes['2xl'],
                  fontWeight: sizing.fontWeights.bold,
                  marginBottom: '0.25rem'
                }}>
                  {content.home.statsCustomers}
                </div>
                <div style={{
                  fontSize: sizing.textSizes.sm,
                  opacity: '0.8'
                }}>
                  {content.home.statsCustomersLabel}
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: sizing.textSizes['2xl'],
                  fontWeight: sizing.fontWeights.bold,
                  marginBottom: '0.25rem'
                }}>
                  {content.home.statsProducts}
                </div>
                <div style={{
                  fontSize: sizing.textSizes.sm,
                  opacity: '0.8'
                }}>
                  {content.home.statsProductsLabel}
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: sizing.textSizes['2xl'],
                  fontWeight: sizing.fontWeights.bold,
                  marginBottom: '0.25rem'
                }}>
                  {content.home.statsCountries}
                </div>
                <div style={{
                  fontSize: sizing.textSizes.sm,
                  opacity: '0.8'
                }}>
                  {content.home.statsCountriesLabel}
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
                fontSize: sizing.textSizes['4xl'],
                color: 'white',
                fontWeight: sizing.fontWeights.bold,
                textAlign: 'center',
                lineHeight: '1.2'
              }}>
                🛍️
                <br />
                <span style={{
                  fontSize: sizing.textSizes.xl,
                  fontWeight: sizing.fontWeights.semibold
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
                fontSize: sizing.textSizes['2xl'],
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
                fontSize: sizing.textSizes.xl,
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
                fontSize: sizing.textSizes.sm,
                fontWeight: sizing.fontWeights.semibold,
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
        padding: pageSection.padding,
        background: pageSection.background,
        backgroundColor: pageSection.backgroundColor
      }}>
        <div style={{
          maxWidth: container.maxWidth,
          margin: container.margin
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: sizing.spacing['3xl']
          }}>
            <h2 style={{
              fontSize: sizing.textSizes['4xl'],
              fontWeight: sizing.fontWeights.extrabold,
              marginBottom: sizing.spacing.md,
              background: hero.backgroundImage,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Shop by Category
            </h2>
            <p style={{
              fontSize: sizing.textSizes.xl,
              color: categoryCard.descriptionColor,
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: typography.lineHeight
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
            {dataLoading ? (
              // Show skeleton loading for categories
              Array.from({ length: 6 }).map((_, index) => (
                <CategoryCardSkeleton key={`category-skeleton-${index}`} />
              ))
            ) : (
              categories.slice(0, 6).map((category, index) => {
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
                  background: categoryCard.backgroundColor,
                  borderRadius: categoryCard.borderRadius,
                  padding: categoryCard.padding,
                  textAlign: 'center',
                  boxShadow: categoryCard.boxShadow,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: categoryCard.border,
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
                    fontSize: sizing.textSizes.xl,
                    fontWeight: sizing.fontWeights.bold,
                    marginBottom: sizing.spacing.sm,
                    color: categoryCard.titleColor
                  }}>
                    {category.name}
                  </h3>
                  
                  <p style={{
                    color: categoryCard.descriptionColor,
                    marginBottom: sizing.spacing.md,
                    lineHeight: typography.lineHeight
                  }}>
                    {category.description}
                  </p>
                  
                  <div style={{
                    display: 'inline-block',
                    background: 'rgba(102, 126, 234, 0.1)',
                    color: '#667eea',
                    padding: '0.5rem 1rem',
                    borderRadius: '50px',
                    fontSize: sizing.textSizes.sm,
                    fontWeight: sizing.fontWeights.semibold
                  }}>
                    Explore Now
                  </div>
                </div>
              </Link>
              );
              })
            )}
          </div>
          
          <div style={{
             textAlign: 'center'
           }}>
             <Link href={`/${storeName}/preview/categories`}>
               <div style={{
                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                 borderRadius: buttonStyles.borderRadius,
                 display: 'inline-block'
               }}>
                 <Button variant="primary" size="large" styles={{
                   ...(theme as any).button,
                   backgroundColor: 'transparent',
                   border: buttonStyles.border,
                   padding: buttonStyles.padding,
                   fontSize: buttonStyles.fontSize,
                   fontWeight: buttonStyles.fontWeight,
                   borderRadius: buttonStyles.borderRadius,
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
        padding: pageSection.padding,
        backgroundColor: pageSection.backgroundColor
      }}>
        <div style={{
          maxWidth: container.maxWidth,
          margin: container.margin
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: sizing.spacing['3xl']
          }}>
            <h2 style={{
              fontSize: sizing.textSizes['4xl'],
              fontWeight: sizing.fontWeights.extrabold,
              marginBottom: sizing.spacing.md,
              background: hero.backgroundImage,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Featured Products
            </h2>
            <p style={{
              fontSize: sizing.textSizes.xl,
              color: categoryCard.descriptionColor,
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: typography.lineHeight
            }}>
              Handpicked items that represent the best of our collection
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            {dataLoading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))
            ) : (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
          
          <div style={{
             textAlign: 'center'
           }}>
             <Link href={`/${storeName}/preview/shop`}>
               <div style={{
                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                 borderRadius: buttonStyles.borderRadius,
                 display: 'inline-block'
               }}>
                 <Button variant="primary" size="large" styles={{
                   ...(theme as any).button,
                   backgroundColor: 'transparent',
                   border: buttonStyles.border,
                   padding: buttonStyles.padding,
                   fontSize: buttonStyles.fontSize,
                   fontWeight: buttonStyles.fontWeight,
                   borderRadius: buttonStyles.borderRadius,
                   color: 'white'
                 }}>
                   View All Products
                 </Button>
               </div>
             </Link>
           </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: pageSection.padding,
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23667eea' fill-opacity='0.03'%3E%3Cpath d='M20 20c0 11.046-8.954 20-20 20v-40c11.046 0 20 8.954 20 20z'/%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div style={{
          maxWidth: container.maxWidth,
          margin: container.margin,
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: sizing.spacing['3xl']
          }}>
            <h2 style={{
              fontSize: sizing.textSizes['4xl'],
              fontWeight: sizing.fontWeights.extrabold,
              marginBottom: sizing.spacing.md,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Why Choose Us?
            </h2>
            <p style={{
              fontSize: sizing.textSizes.xl,
              color: feature?.descriptionColor || '#666',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: typography.lineHeight
            }}>
              Experience the difference with our premium service and quality products
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                icon: '🚚',
                title: 'Free Shipping',
                description: 'Free shipping on all orders over $50. Fast and reliable delivery to your doorstep.'
              },
              {
                icon: '🔒',
                title: 'Secure Payment',
                description: 'Your payment information is encrypted and secure. Shop with confidence.'
              },
              {
                icon: '↩️',
                title: 'Easy Returns',
                description: '30-day return policy. Not satisfied? Return it hassle-free.'
              },
              {
                icon: '🎧',
                title: '24/7 Support',
                description: 'Our customer service team is here to help you anytime, anywhere.'
              }
            ].map((feature, index) => (
              <div key={index} style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '20px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }} className="feature-card">
                {/* Icon */}
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: (feature as any)?.iconBackgroundColor || '#667eea',
                  color: (feature as any)?.iconColor || '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: sizing.textSizes['2xl'],
                  margin: '0 auto 1.5rem',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
                }}>
                  {feature.icon}
                </div>
                
                {/* Content */}
                <h3 style={{
                  fontSize: sizing.textSizes.xl,
                  fontWeight: sizing.fontWeights.bold,
                  marginBottom: sizing.spacing.sm,
                  color: (feature as any)?.titleColor || '#333'
                }}>
                  {feature.title}
                </h3>
                
                <p style={{
                  color: (feature as any)?.descriptionColor || '#666',
                  lineHeight: typography.lineHeight
                }}>
                  {feature.description}
                </p>
                
                {/* Decorative Element */}
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  right: '-50%',
                  width: '100px',
                  height: '100px',
                  background: 'linear-gradient(45deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))',
                  borderRadius: '50%',
                  transform: 'rotate(45deg)'
                }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section style={{
        padding: pageSection.padding,
        background: hero.backgroundImage,
        color: hero.color,
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-16.569-13.431-30-30-30v60c16.569 0 30-13.431 30-30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div style={{
          maxWidth: container.maxWidth,
          margin: container.margin,
          textAlign: 'center',
          position: 'relative',
          zIndex: 1
        }}>
          <h2 style={{
            fontSize: sizing.textSizes['4xl'],
            fontWeight: sizing.fontWeights.extrabold,
            marginBottom: sizing.spacing.md,
            color: hero.color
          }}>
            Stay Updated
          </h2>
          
          <p style={{
            fontSize: sizing.textSizes.xl,
            marginBottom: sizing.spacing['2xl'],
            opacity: '0.9',
            maxWidth: '600px',
            margin: '0 auto 2rem',
            color: hero.color
          }}>
            Subscribe to our newsletter and be the first to know about new products, exclusive offers, and style tips.
          </p>
          
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            <input
              type="email"
              placeholder="Enter your email address"
              style={{
                flex: '1',
                minWidth: '250px',
                padding: (theme as any).input.padding,
                borderRadius: (theme as any).input.borderRadius,
                border: (theme as any).input.border,
                fontSize: (theme as any).input.fontSize,
                fontFamily: (theme as any).input.fontFamily,
                backgroundColor: (theme as any).input.backgroundColor,
                color: (theme as any).input.color,
                outline: (theme as any).input.outline
              }}
            />
            <Button variant="primary" size="large" styles={{
              ...(theme as any).button,
              backgroundColor: 'white',
              color: '#667eea',
              border: buttonStyles.border,
              padding: buttonStyles.padding,
              fontSize: buttonStyles.fontSize,
              fontWeight: buttonStyles.fontWeight,
              borderRadius: buttonStyles.borderRadius
            }}>
              Subscribe
            </Button>
          </div>
          
          <p style={{
            fontSize: sizing.textSizes.sm,
            marginTop: '1rem',
            opacity: '0.8',
            color: hero.color
          }}>
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        .hero-grid:hover .hero-grid > div:first-child {
          transform: translateX(-10px);
          transition: transform 0.3s ease;
        }
        
        .category-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }
        
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
        }
      `}</style>
    </div>
  );
}