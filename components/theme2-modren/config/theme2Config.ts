// theme2-modern/config/theme2Config.ts
import { Theme2 } from '../types/styles';

export const theme2Config: Theme2 = {
  layout: {
    container: {
      width: '100%',
      padding: 'clamp(1rem, 3vw, 2rem)',
      maxWidth: '1440px'
    },
    grid: {
      gap: 'clamp(1rem, 2vw, 2rem)',
      columns: 'repeat(12, 1fr)'
    },
    section: {
      padding: {
        top: 'clamp(3rem, 6vw, 6rem)',
        bottom: 'clamp(3rem, 6vw, 6rem)',
        horizontal: 'clamp(1rem, 3vw, 2rem)'
      },
      margin: {
        top: 'clamp(2rem, 4vw, 4rem)',
        bottom: 'clamp(2rem, 4vw, 4rem)'
      }
    }
  },

  visuals: {
    colors: {
      brand: {
        primary: '#1A1A1A',
        secondary: '#C9A87D',
        accent: '#D4AF37'
      },
      text: {
        primary: '#1A1A1A',
        secondary: '#666666',
        inverse: '#FFFFFF'
      },
      background: {
        main: '#FFFFFF',
        alt: '#F8F8F8',
        dark: '#1A1A1A'
      },
      state: {
        success: '#2D9B63',
        error: '#D64545',
        warning: '#F5A623'
      }
    },
    typography: {
      fonts: {
        heading: "'Cormorant Garamond', Georgia, serif",
        body: "'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
      },
      sizes: {
        title: 'clamp(2rem, 5vw, 4rem)',
        subtitle: 'clamp(1.25rem, 3vw, 2rem)',
        heading: 'clamp(1.25rem, 2.5vw, 1.75rem)',
        body: 'clamp(0.9375rem, 1.5vw, 1rem)',
        small: 'clamp(0.8125rem, 1.2vw, 0.875rem)'
      },
      weights: {
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700
      }
    },
    effects: {
      shadows: {
        small: '0 2px 8px rgba(0,0,0,0.08)',
        medium: '0 4px 16px rgba(0,0,0,0.1)',
        large: '0 8px 32px rgba(0,0,0,0.12)'
      },
      radius: {
        small: '6px',
        medium: '12px',
        large: '20px'
      },
      transitions: {
        fast: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        normal: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        slow: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
      }
    }
  },

  pages: {
    home: {
      hero: {
        height: 'clamp(500px, 90vh, 900px)',
        overlay: 'linear-gradient(135deg, rgba(26,26,26,0.85) 0%, rgba(26,26,26,0.6) 100%)',
        textAlign: 'left'
      },
      trustBadges: {
        background: '#F8F8F8',
        padding: 'clamp(2rem, 4vw, 3rem) 0',
        items: [
          {
            icon: '🚚',
            title: 'Free Shipping',
            description: 'On orders over $50'
          },
          {
            icon: '🔒',
            title: 'Secure Payment',
            description: '100% protected checkout'
          },
          {
            icon: '↩️',
            title: 'Easy Returns',
            description: '30-day return policy'
          },
          {
            icon: '💎',
            title: 'Premium Quality',
            description: 'Handpicked products'
          }
        ]
      },
      featuredProducts: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: 'linear-gradient(to bottom, #FFFFFF 0%, #F8F8F8 100%)',
        title: 'Featured Collection',
        subtitle: 'Discover our handpicked selection of premium products',
        badge: {
          text: '✨ Curated Selection',
          background: 'rgba(201, 168, 125, 0.1)',
          color: '#C9A87D'
        },
        grid: {
          columns: 4,
          gap: 'clamp(1rem, 2vw, 2rem)'
        }
      },
      categoryShowcase: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: '#FFFFFF',
        title: 'Shop by Category',
        subtitle: 'Explore our curated collections',
        grid: {
          columns: 3,
          gap: 'clamp(1rem, 2vw, 2rem)'
        },
        card: {
          height: 'clamp(280px, 40vw, 400px)',
          overlay: 'linear-gradient(to top, rgba(26,26,26,0.8) 0%, rgba(26,26,26,0.3) 100%)',
          hoverOverlay: 'linear-gradient(to top, rgba(201,168,125,0.9) 0%, rgba(201,168,125,0.5) 100%)'
        },
        categoryImages: {
          "Women's Fashion": 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=600&fit=crop',
          "Men's Fashion": 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&h=600&fit=crop',
          'Electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=600&fit=crop',
          'Accessories': 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&h=600&fit=crop',
          'Home & Living': 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=600&fit=crop',
          'Beauty': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=600&fit=crop',
          'Sports': 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop',
          'Books': 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&h=600&fit=crop',
          'default': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop'
        }
      },
      brandStory: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: 'linear-gradient(to bottom, #F8F8F8 0%, #FFFFFF 100%)',
        textAlign: 'center',
        title: {
          fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
          color: '#1A1A1A',
          marginBottom: 'clamp(1rem, 2vw, 2rem)'
        },
        content: {
          maxWidth: '800px',
          fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
          lineHeight: '1.8'
        }
      },
      testimonials: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: '#FFFFFF',
        title: 'What Our Customers Say',
        subtitle: 'Real experiences from real customers',
        items: [
          {
            name: 'Emma Thompson',
            role: 'Verified Buyer',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
            rating: 5,
            text: 'Absolutely love the quality and fast shipping! The products exceeded my expectations and customer service was outstanding.'
          },
          {
            name: 'Michael Chen',
            role: 'Verified Buyer',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
            rating: 5,
            text: 'Best online shopping experience I\'ve had. The attention to detail in packaging and product quality is remarkable.'
          },
          {
            name: 'Sarah Johnson',
            role: 'Verified Buyer',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
            rating: 5,
            text: 'I keep coming back for more! The curated selection makes shopping easy and every purchase has been perfect.'
          }
        ]
      },
      stats: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: '#1A1A1A',
        items: [
          {
            value: '10,000+',
            label: 'Happy Customers',
            icon: '😊'
          },
          {
            value: '500+',
            label: 'Premium Products',
            icon: '📦'
          },
          {
            value: '50+',
            label: 'Countries Served',
            icon: '🌍'
          },
          {
            value: '4.9/5',
            label: 'Customer Rating',
            icon: '⭐'
          }
        ]
      },
      uspSection: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: 'linear-gradient(to bottom, #FFFFFF 0%, #F8F8F8 100%)',
        title: 'Why Choose Us',
        subtitle: 'Experience the difference with our premium service',
        items: [
          {
            icon: '✨',
            title: 'Curated Selection',
            description: 'Every product is carefully handpicked by our expert team to ensure the highest quality standards.'
          },
          {
            icon: '🌿',
            title: 'Sustainable Practices',
            description: 'We prioritize eco-friendly products and sustainable packaging to protect our planet.'
          },
          {
            icon: '🚀',
            title: 'Fast Delivery',
            description: 'Quick and reliable shipping with real-time tracking on all orders.'
          },
          {
            icon: '💬',
            title: '24/7 Support',
            description: 'Our dedicated customer service team is always here to help you with any questions.'
          }
        ]
      }
    },
    about: {
      hero: {
        height: 'clamp(400px, 60vh, 600px)',
        background: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop',
        overlay: 'linear-gradient(135deg, rgba(26,26,26,0.8) 0%, rgba(26,26,26,0.6) 100%)'
      },
      story: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: 'linear-gradient(to bottom, #FFFFFF 0%, #F8F8F8 100%)',
        layout: 'two-column',
        image: {
          url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
          position: 'right',
          borderRadius: '20px'
        }
      },
      timeline: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: '#FFFFFF',
        title: 'Our Journey',
        subtitle: 'Key milestones that shaped our story',
        events: [
          {
            year: '2019',
            title: 'The Beginning',
            description: 'Founded with a vision to bring quality luxury products to everyone.',
            icon: '🚀'
          },
          {
            year: '2020',
            title: 'First Milestone',
            description: 'Reached 1,000 happy customers and expanded our product catalog.',
            icon: '🎉'
          },
          {
            year: '2021',
            title: 'Going Global',
            description: 'Launched international shipping to 50+ countries worldwide.',
            icon: '🌍'
          },
          {
            year: '2022',
            title: 'Sustainability Focus',
            description: 'Committed to 100% eco-friendly packaging and sustainable practices.',
            icon: '🌱'
          },
          {
            year: '2023',
            title: 'Community Growth',
            description: 'Built a thriving community of 10,000+ satisfied customers.',
            icon: '💚'
          }
        ]
      },
      missionVision: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: 'linear-gradient(to bottom, #F8F8F8 0%, #FFFFFF 100%)',
        gap: 'clamp(1.5rem, 3vw, 3rem)',
        card: {
          background: '#FFFFFF',
          padding: 'clamp(2rem, 4vw, 3rem)',
          borderRadius: '16px',
          shadow: '0 4px 24px rgba(0, 0, 0, 0.08)'
        }
      },
      values: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: '#FFFFFF',
        title: 'Our Core Values',
        subtitle: 'The principles that guide everything we do',
        items: [
          {
            icon: '💎',
            title: 'Excellence',
            description: 'We never compromise on quality. Every product meets our rigorous standards.',
            color: '#C9A87D'
          },
          {
            icon: '🤝',
            title: 'Integrity',
            description: 'Honest, transparent, and ethical in all our business practices.',
            color: '#1A1A1A'
          },
          {
            icon: '🌟',
            title: 'Innovation',
            description: 'Constantly evolving to bring you the latest and greatest products.',
            color: '#D4AF37'
          },
          {
            icon: '💚',
            title: 'Sustainability',
            description: 'Committed to protecting our planet for future generations.',
            color: '#2D9B63'
          }
        ]
      },
      team: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: 'linear-gradient(to bottom, #F8F8F8 0%, #FFFFFF 100%)',
        title: 'Meet Our Team',
        subtitle: 'The passionate people behind our success',
        grid: {
          columns: 3,
          gap: 'clamp(1.5rem, 3vw, 2rem)'
        },
        card: {
          imageSize: '280px'
        }
      },
      awards: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: '#FFFFFF',
        title: 'Awards & Recognition',
        grid: {
          columns: 3,
          gap: 'clamp(1.5rem, 3vw, 2rem)'
        },
        award: {
          background: '#F8F8F8',
          padding: 'clamp(1.5rem, 3vw, 2rem)',
          borderRadius: '12px',
          shadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
          imageSize: '100px'
        }
      },
      ctaBanner: {
        padding: 'clamp(3rem, 6vw, 6rem) 0',
        background: 'linear-gradient(135deg, #C9A87D 0%, #D4AF37 100%)',
        title: 'Ready to Experience Luxury?',
        subtitle: 'Join thousands of satisfied customers who trust us for quality',
        buttonText: 'Start Shopping'
      }
    },
    shop: {
      hero: {
        height: 'clamp(300px, 50vh, 500px)',
        background: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=900&fit=crop',
        overlay: 'linear-gradient(135deg, rgba(26,26,26,0.8) 0%, rgba(26,26,26,0.6) 100%)'
      },
      filters: {
        position: 'top',
        width: '100%',
        background: '#FFFFFF',
        padding: 'clamp(1rem, 2vw, 1.5rem)',
        sticky: true
      },
      products: {
        padding: 'clamp(2rem, 4vw, 3rem) 0',
        background: '#FFFFFF',
        grid: {
          columns: 3,
          gap: 'clamp(1rem, 2vw, 2rem)'
        },
        card: {
          ratio: '3/4',
          padding: 'clamp(1rem, 2vw, 1.5rem)'
        }
      },
      featuredBanner: {
        padding: 'clamp(3rem, 6vw, 4rem) 0',
        background: 'linear-gradient(135deg, #F8F8F8 0%, #FFFFFF 100%)',
        title: 'Featured Collection',
        description: 'Handpicked items that represent the best of our catalog',
        image: 'https://images.unsplash.com/photo-1467043153537-a4fba2cd39ef?w=800&h=600&fit=crop'
      },
      emptyState: {
        icon: '🔍',
        title: 'No Products Found',
        description: 'Try adjusting your filters or search terms'
      }
    },
    categories: {
      header: {
        padding: 'clamp(2rem, 4vw, 3rem) 0',
        background: '#FFFFFF',
        title: {
          fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
          color: '#1A1A1A',
          marginBottom: 'clamp(0.5rem, 1vw, 1rem)'
        },
        subtitle: {
          fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
          color: '#666666'
        }
      },
      grid: {
        columns: 2,
        gap: 'clamp(1rem, 2vw, 2rem)'
      },
      card: {
        height: 'clamp(250px, 35vw, 350px)',
        overlay: 'linear-gradient(to top, rgba(26,26,26,0.8) 0%, rgba(26,26,26,0.3) 100%)',
        hoverOverlay: 'linear-gradient(to top, rgba(201,168,125,0.9) 0%, rgba(201,168,125,0.5) 100%)',
        borderRadius: '16px'
      },
      featuredCategory: {
        padding: 'clamp(3rem, 6vw, 5rem) 0',
        background: 'linear-gradient(to bottom, #F8F8F8 0%, #FFFFFF 100%)',
        title: 'Explore All Categories'
      }
    },
    cart: {
      header: {
        padding: 'clamp(1.5rem, 3vw, 2rem) 0',
        background: '#FFFFFF'
      },
      layout: {
        columns: '1fr',
        gap: 'clamp(1.5rem, 3vw, 2rem)'
      },
      items: {
        background: '#FFFFFF',
        padding: 'clamp(1rem, 2vw, 1.5rem)',
        borderRadius: '12px',
        gap: 'clamp(0.75rem, 1.5vw, 1rem)'
      },
      summary: {
        background: 'linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 100%)',
        padding: 'clamp(1.5rem, 3vw, 2rem)',
        borderRadius: '16px',
        sticky: true,
        top: '2rem'
      },
      emptyState: {
        icon: '🛒',
        iconSize: 'clamp(4rem, 8vw, 6rem)',
        title: 'Your Cart is Empty',
        description: 'Start adding items and build your perfect order'
      },
      recommendedProducts: {
        padding: 'clamp(3rem, 6vw, 5rem) 0',
        background: 'linear-gradient(to bottom, #F8F8F8 0%, #FFFFFF 100%)',
        title: 'You May Also Like',
        grid: {
          columns: 4,
          gap: 'clamp(1rem, 2vw, 1.5rem)'
        }
      }
    }
  },

  components: {
    button: {
      sizes: {
        small: {
          padding: 'clamp(0.5rem, 1vw, 0.625rem) clamp(1rem, 2vw, 1.25rem)',
          fontSize: 'clamp(0.8125rem, 1.2vw, 0.875rem)'
        },
        medium: {
          padding: 'clamp(0.75rem, 1.5vw, 0.875rem) clamp(1.5rem, 3vw, 2rem)',
          fontSize: 'clamp(0.9375rem, 1.5vw, 1rem)'
        },
        large: {
          padding: 'clamp(1rem, 2vw, 1.25rem) clamp(2rem, 4vw, 2.5rem)',
          fontSize: 'clamp(1rem, 1.8vw, 1.125rem)'
        }
      },
      variants: {
        primary: {
          background: '#C9A87D',
          color: '#FFFFFF',
          hover: '#D4AF37'
        },
        secondary: {
          background: '#1A1A1A',
          color: '#FFFFFF',
          border: '2px solid #1A1A1A',
          hover: '#2A2A2A'
        },
        outline: {
          background: 'transparent',
          color: '#1A1A1A',
          border: '2px solid #1A1A1A',
          hover: '#1A1A1A'
        },
        text: {
          color: '#1A1A1A',
          hover: '#C9A87D'
        }
      }
    },
    card: {
      padding: 'clamp(1rem, 2vw, 1.5rem)',
      background: '#FFFFFF',
      shadow: '0 4px 16px rgba(0,0,0,0.08)',
      borderRadius: '12px',
      hover: {
        transform: 'translateY(-8px)',
        shadow: '0 12px 32px rgba(0,0,0,0.12)'
      }
    },
    input: {
      height: 'clamp(2.75rem, 5vw, 3.5rem)',
      padding: '0 clamp(0.875rem, 1.5vw, 1rem)',
      border: '2px solid #E5E5E5',
      borderRadius: '8px',
      focus: {
        borderColor: '#C9A87D',
        shadow: '0 0 0 3px rgba(201,168,125,0.1)'
      }
    },
    navbar: {
      height: 'clamp(4rem, 8vw, 5rem)',
      background: '#FFFFFF',
      sticky: true,
      shadow: '0 2px 12px rgba(0,0,0,0.08)',
      links: {
        spacing: 'clamp(1rem, 2vw, 2rem)',
        color: '#1A1A1A',
        hoverColor: '#C9A87D',
        fontSize: 'clamp(0.9375rem, 1.5vw, 1rem)',
        fontWeight: 500
      }
    },
    footer: {
      background: '#1A1A1A',
      padding: 'clamp(3rem, 6vw, 6rem) clamp(1rem, 3vw, 2rem)',
      grid: {
        columns: 4,
        gap: 'clamp(2rem, 4vw, 3rem)'
      }
    }
  },

  images: {
    home: {
      hero: {
        background: 'https://images.unsplash.com/photo-1511897514563-4bec13dad9b0?w=1600&h=900&fit=crop&q=80'
      },
      brandStory: {
        image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&q=80'
      }
    },
    about: {
      hero: {
        background: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1600&h=900&fit=crop&q=80'
      },
      story: {
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80'
      },
      awards: {
        images: [
          'https://images.unsplash.com/photo-1567608285969-e06b3ee3f731?w=400&h=400&fit=crop',
          'https://images.unsplash.com/photo-1572635196184-84e35138cf62?w=400&h=400&fit=crop',
          'https://images.unsplash.com/photo-1579532536935-619928decd08?w=400&h=400&fit=crop'
        ]
      }
    },
    shop: {
      hero: {
        background: 'https://images.unsplash.com/photo-1556388275-bb5585725aca?w=1600&h=900&fit=crop&q=80'
      },
      featuredBanner: {
        image: 'https://images.unsplash.com/photo-1467043153537-a4fba2cd39ef?w=800&h=600&fit=crop'
      }
    }
  },

  content: {
    home: {
      heroTitle: 'Luxury Redefined',
      heroDescription: 'Discover curated collections of premium products that elevate your lifestyle. Quality craftsmanship meets timeless elegance.',
      heroButtons: {
        primary: 'Shop Now',
        secondary: 'Browse Collections'
      },
      brandStoryTitle: 'Crafting Excellence Since 1990',
      brandStoryText: 'We believe that luxury should be accessible to everyone. Every product in our collection is carefully curated to meet the highest standards of quality, design, and craftsmanship. Our journey began with a simple mission: to bring the world\'s finest products directly to your doorstep.'
    },
    about: {
      heroTitle: 'Our Legacy of Excellence',
      heroSubtitle: 'Crafting exceptional experiences since our inception',
      storyTitle: 'Our Journey',
      storyParagraph1: 'Founded with a vision to redefine luxury retail, we set out to create a shopping experience that combines the finest products with unparalleled service.',
      storyParagraph2: 'Our team of passionate experts travels the world to discover unique, high-quality products that meet our exacting standards.',
      storyParagraph3: 'Today, we\'re proud to serve thousands of discerning customers globally, delivering exceptional quality with every order.',
      missionTitle: 'Our Mission',
      missionText: 'To redefine luxury through innovative design, exceptional quality, and sustainable practices that benefit both our customers and the planet.',
      visionTitle: 'Our Vision',
      visionText: 'To become the world\'s most trusted destination for premium products, known for our commitment to excellence and customer satisfaction.',
      teamTitle: 'Meet Our Team',
      teamSubtitle: 'The passionate people behind our success',
      teamMembers: [
        {
          name: 'Sarah Anderson',
          role: 'Founder & CEO',
          description: 'Visionary leader with 20+ years in luxury retail',
          imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop'
        },
        {
          name: 'Michael Rodriguez',
          role: 'Head of Curation',
          description: 'Expert curator with an eye for exceptional products',
          imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop'
        },
        {
          name: 'Emily Chen',
          role: 'Customer Experience Director',
          description: 'Dedicated to creating unforgettable customer journeys',
          imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop'
        }
      ]
    },
    shop: {
      heroTitle: 'Luxury Collection',
      heroSubtitle: 'Discover our curated selection of premium products',
      featuredTitle: 'Featured Collections',
      featuredSubtitle: 'Handpicked items that represent the best of our catalog'
    },
    categories: {
      pageTitle: 'Shop by Category',
      pageDescription: 'Explore our carefully curated collections',
      ctaTitle: 'Can\'t Find What You\'re Looking For?',
      ctaDescription: 'Browse our complete product catalog or contact our team'
    },
    cart: {
      emptyTitle: 'Your Cart is Empty',
      emptyDescription: 'Start adding items and build your perfect order'
    }
  }
};