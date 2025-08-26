'use client';

import React from 'react';
import Link from 'next/link';
import { getFeaturedProducts } from '../data/products';
import { categories } from '../data/categories';
import { defaultTheme } from '../config/defaultTheme';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: defaultTheme.sizing.heights.hero,
        display: 'flex',
        alignItems: 'center',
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
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: defaultTheme.sizing.spacing.containerPadding,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: defaultTheme.sizing.spacing['3xl'],
          alignItems: 'center',
          position: 'relative' as const,
          zIndex: 1
        }} className="hero-grid">
          {/* Left Content */}
          <div style={{
            color: 'white'
          }}>
            <div style={{
              display: 'inline-block',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              padding: '0.5rem 1rem',
              borderRadius: '50px',
              fontSize: defaultTheme.sizing.textSizes.sm,
              fontWeight: defaultTheme.sizing.fontWeights.semibold,
              marginBottom: '2rem',
              backdropFilter: 'blur(10px)'
            }}>
              ✨ New Collection Available
            </div>
            
            <h1 style={{
              fontSize: defaultTheme.sizing.textSizes.heroTitle,
              fontWeight: defaultTheme.sizing.fontWeights.extrabold,
              lineHeight: '1.1',
              marginBottom: defaultTheme.sizing.spacing.lg,
              background: 'linear-gradient(45deg, #ffffff, #e0e7ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {defaultTheme.content.home.heroTitle}
            </h1>
            
            <p style={{
              fontSize: defaultTheme.sizing.textSizes.heroSubtitle,
              lineHeight: '1.7',
              marginBottom: defaultTheme.sizing.spacing['2xl'],
              opacity: '0.9',
              maxWidth: '500px'
            }}>
              {defaultTheme.content.home.heroDescription}
            </p>
            
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '3rem'
            }}>
              <Link href="/shop">
                 <div style={{
                   boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                   borderRadius: '50px',
                   display: 'inline-block'
                 }}>
                   <Button variant="primary" size="large" styles={{
                     ...defaultTheme.button,
                     backgroundColor: 'white',
                     color: '#667eea',
                     border: 'none',
                     padding: '1rem 2rem',
                     fontSize: defaultTheme.sizing.textSizes.lg,
                fontWeight: defaultTheme.sizing.fontWeights.semibold,
                     borderRadius: '50px',
                     transition: 'all 0.3s ease'
                   }}>
                     🛍️ Shop Now
                   </Button>
                 </div>
               </Link>
              <Link href="/categories">
                 <div style={{
                   backdropFilter: 'blur(10px)',
                   borderRadius: '50px',
                   display: 'inline-block'
                 }}>
                   <Button variant="outline" size="large" styles={{
                     ...defaultTheme.button,
                     backgroundColor: 'rgba(255, 255, 255, 0.1)',
                     color: 'white',
                     border: '2px solid rgba(255, 255, 255, 0.3)',
                     padding: '1rem 2rem',
                     fontSize: defaultTheme.sizing.textSizes.lg,
                fontWeight: defaultTheme.sizing.fontWeights.semibold,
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
                  fontSize: defaultTheme.sizing.textSizes['2xl'],
                fontWeight: defaultTheme.sizing.fontWeights.bold,
                  marginBottom: '0.25rem'
                }}>
                  {defaultTheme.content.home.statsCustomers}
                </div>
                <div style={{
                  fontSize: defaultTheme.sizing.textSizes.sm,
                  opacity: '0.8'
                }}>
                  {defaultTheme.content.home.statsCustomersLabel}
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: defaultTheme.sizing.textSizes['2xl'],
                fontWeight: defaultTheme.sizing.fontWeights.bold,
                  marginBottom: '0.25rem'
                }}>
                  {defaultTheme.content.home.statsProducts}
                </div>
                <div style={{
                  fontSize: defaultTheme.sizing.textSizes.sm,
                  opacity: '0.8'
                }}>
                  {defaultTheme.content.home.statsProductsLabel}
                </div>
              </div>
              <div>
                <div style={{
                  fontSize: defaultTheme.sizing.textSizes['2xl'],
                fontWeight: defaultTheme.sizing.fontWeights.bold,
                  marginBottom: '0.25rem'
                }}>
                  {defaultTheme.content.home.statsCountries}
                </div>
                <div style={{
                  fontSize: defaultTheme.sizing.textSizes.sm,
                  opacity: '0.8'
                }}>
                  {defaultTheme.content.home.statsCountriesLabel}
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
                fontSize: defaultTheme.sizing.textSizes['4xl'],
                color: 'white',
                fontWeight: defaultTheme.sizing.fontWeights.bold,
                textAlign: 'center',
                lineHeight: '1.2'
              }}>
                🛍️
                <br />
                <span style={{
                  fontSize: defaultTheme.sizing.textSizes.xl,
                  fontWeight: defaultTheme.sizing.fontWeights.semibold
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
                fontSize: defaultTheme.sizing.textSizes['2xl'],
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
                fontSize: defaultTheme.sizing.textSizes.xl,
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
                fontSize: defaultTheme.sizing.textSizes.sm,
                fontWeight: defaultTheme.sizing.fontWeights.semibold,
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
        padding: '6rem 2rem',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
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
              fontSize: defaultTheme.sizing.textSizes['4xl'],
              fontWeight: defaultTheme.sizing.fontWeights.extrabold,
              marginBottom: '1rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Shop by Category
            </h2>
            <p style={{
              fontSize: defaultTheme.sizing.textSizes.xl,
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: '1.6'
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
              <Link key={category.name} href={`/shop?category=${category.name.toLowerCase()}`}>
                <div style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '2rem',
                  textAlign: 'center',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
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
                    fontSize: defaultTheme.sizing.textSizes.xl,
                    fontWeight: defaultTheme.sizing.fontWeights.bold,
                    marginBottom: '0.75rem',
                    color: '#1f2937'
                  }}>
                    {category.name}
                  </h3>
                  
                  <p style={{
                    color: '#64748b',
                    marginBottom: '1rem',
                    lineHeight: '1.5'
                  }}>
                    {category.description}
                  </p>
                  
                  <div style={{
                    display: 'inline-block',
                    background: 'rgba(102, 126, 234, 0.1)',
                    color: '#667eea',
                    padding: '0.5rem 1rem',
                    borderRadius: '50px',
                    fontSize: defaultTheme.sizing.textSizes.sm,
                    fontWeight: defaultTheme.sizing.fontWeights.semibold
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
             <Link href="/categories">
               <div style={{
                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                 borderRadius: '50px',
                 display: 'inline-block'
               }}>
                 <Button variant="primary" size="large" styles={{
                   ...defaultTheme.button,
                   backgroundColor: 'transparent',
                   border: 'none',
                   padding: '1rem 2rem',
                   fontSize: defaultTheme.sizing.textSizes.lg,
                   fontWeight: defaultTheme.sizing.fontWeights.semibold,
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
              fontSize: defaultTheme.sizing.textSizes['4xl'],
              fontWeight: defaultTheme.sizing.fontWeights.extrabold,
              marginBottom: '1rem',
              color: '#1f2937'
            }}>
              {defaultTheme.content.home.featuredTitle}
            </h2>
            <p style={{
              fontSize: defaultTheme.sizing.textSizes.xl,
              color: '#64748b',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              {defaultTheme.content.home.featuredSubtitle}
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
        padding: '4rem 2rem',
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: defaultTheme.sizing.textSizes['3xl'],
            fontWeight: defaultTheme.sizing.fontWeights.bold,
            textAlign: 'center',
            marginBottom: '3rem',
            color: '#333'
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
              padding: '2rem'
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
                fontSize: defaultTheme.sizing.textSizes.xl
              }}>
                🚚
              </div>
              <h3 style={{
                fontSize: defaultTheme.sizing.textSizes.xl,
                fontWeight: defaultTheme.sizing.fontWeights.semibold,
                marginBottom: '0.5rem',
                color: '#333'
              }}>
                Fast Delivery
              </h3>
              <p style={{
                color: '#666',
                lineHeight: '1.6'
              }}>
                Quick and reliable shipping to your doorstep with real-time tracking.
              </p>
            </div>
            
            <div style={{
              textAlign: 'center',
              padding: '2rem'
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
                fontSize: defaultTheme.sizing.textSizes.xl
              }}>
                🛡️
              </div>
              <h3 style={{
                fontSize: defaultTheme.sizing.textSizes.xl,
                fontWeight: defaultTheme.sizing.fontWeights.semibold,
                marginBottom: '0.5rem',
                color: '#333'
              }}>
                Secure Shopping
              </h3>
              <p style={{
                color: '#666',
                lineHeight: '1.6'
              }}>
                Your data and payments are protected with industry-standard security.
              </p>
            </div>
            
            <div style={{
              textAlign: 'center',
              padding: '2rem'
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
                fontSize: defaultTheme.sizing.textSizes.xl
              }}>
                ⭐
              </div>
              <h3 style={{
                fontSize: defaultTheme.sizing.textSizes.xl,
                fontWeight: defaultTheme.sizing.fontWeights.semibold,
                marginBottom: '0.5rem',
                color: '#333'
              }}>
                Quality Products
              </h3>
              <p style={{
                color: '#666',
                lineHeight: '1.6'
              }}>
                Carefully curated products from trusted brands and suppliers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
