// theme2/config/theme2Config.ts
import { Theme2 } from '../types/styles';

export const theme2Config: Theme2 = {
  layout: {
    container: {
      width: '100%',
      padding: '0 2rem',
      maxWidth: '1440px'
    },
    grid: {
      gap: '2rem',
      columns: 'repeat(12, 1fr)'
    },
    section: {
      padding: {
        top: '6rem',
        bottom: '6rem',
        horizontal: '2rem'
      },
      margin: {
        top: '4rem',
        bottom: '4rem'
      }
    }
  },

  images: {
    home: {
      hero: {
        background: 'https://images.unsplash.com/photo-1511897514563-4bec13dad9b0?q=80&w=2670&auto=format&fit=crop'
      },
      brandStory: {
        image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2670&auto=format&fit=crop'
      },
      featuredCollection: {
        image: 'https://images.unsplash.com/photo-1467043153537-a4fba2cd39ef?q=80&w=2574&auto=format&fit=crop'
      }
    },
    about: {
      hero: {
        background: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2670&auto=format&fit=crop'
      },
      story: {
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop'
      },
      awards: {
        images: [
          'https://images.unsplash.com/photo-1567608285969-e06b3ee3f731?q=80&w=2670&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1572635196184-84e35138cf62?q=80&w=2580&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1579532536935-619928decd08?q=80&w=2670&auto=format&fit=crop'
        ]
      }
    },
    shop: {
      banner: {
        background: 'https://images.unsplash.com/photo-1556388275-bb5585725aca?q=80&w=2670&auto=format&fit=crop'
      },
      categories: {
        defaultImage: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=2670&auto=format&fit=crop'
      }
    }
  },

  visuals: {
    colors: {
      brand: {
        primary: '#1A1A1A',     // Rich black
        secondary: '#C9A87D',   // Gold
        accent: '#D4AF37'       // Metallic gold
      },
      text: {
        primary: '#1A1A1A',     // Rich black
        secondary: '#666666',   // Dark gray
        inverse: '#FFFFFF'      // White
      },
      background: {
        main: '#FFFFFF',        // White
        alt: '#F8F8F8',        // Light gray
        dark: '#1A1A1A'        // Rich black
      },
      state: {
        success: '#2D9B63',    // Green
        error: '#D64545',      // Red
        warning: '#F5A623'     // Orange
      }
    },
    typography: {
      fonts: {
        heading: 'Cormorant Garamond, serif',
        body: 'Montserrat, sans-serif'
      },
      sizes: {
        title: 'clamp(2.5rem, 5vw, 4rem)',
        subtitle: 'clamp(1.5rem, 3vw, 2rem)',
        heading: 'clamp(1.25rem, 2vw, 1.5rem)',
        body: '1rem',
        small: '0.875rem'
      },
      weights: {
        normal: 400,
        bold: 700
      }
    },
    effects: {
      shadows: {
        small: '0 2px 4px rgba(0,0,0,0.1)',
        medium: '0 4px 12px rgba(0,0,0,0.1)',
        large: '0 8px 24px rgba(0,0,0,0.1)'
      },
      radius: {
        small: '4px',
        medium: '8px',
        large: '16px'
      },
      transitions: {
        fast: 'all 0.2s ease',
        normal: 'all 0.3s ease'
      }
    }
  },

  pages: {
    home: {
      hero: {
        height: '90vh',
        overlay: 'linear-gradient(to right, rgba(26,26,26,0.9), rgba(26,26,26,0.6))',
        textAlign: 'left'
      },
      features: {
        columns: 3,
        spacing: '4rem',
        iconSize: '3rem'
      },
      products: {
        grid: {
          columns: 3,
          gap: '2rem'
        },
        card: {
          ratio: '3/4',
          padding: '1.5rem'
        }
      },
      brandStory: {
        height: 'auto',
        padding: '6rem 0',
        background: '#F8F9FA',
        textAlign: 'center',
        title: {
          fontSize: '2.5rem',
          color: '#1A1A1A',
          marginBottom: '2rem'
        },
        content: {
          maxWidth: '800px',
          fontSize: '1.125rem',
          lineHeight: '1.8'
        },
        values: {
          gap: '2rem',
          columns: 'repeat(3, 1fr)'
        }
      },
      trendingProducts: {
        padding: '6rem 0',
        background: '#FFFFFF',
        title: {
          fontSize: '2.5rem',
          color: '#1A1A1A',
          marginBottom: '3rem'
        },
        grid: {
          gap: '2rem',
          columns: 'repeat(4, 1fr)'
        },
        card: {
          background: '#FFFFFF',
          padding: '1rem',
          borderRadius: '8px',
          shadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }
      }
    },
    about: {
      header: {
        height: '60vh',
        spacing: '4rem'
      },
      story: {
        layout: 'grid',
        imageSize: '600px'
      },
      team: {
        grid: {
          columns: 4,
          gap: '2rem'
        },
        card: {
          width: '100%',
          imageSize: '300px'
        }
      },
      missionVision: {
        background: '#FFFFFF',
        padding: '6rem 0',
        gap: '3rem',
        card: {
          background: '#F8F9FA',
          padding: '3rem',
          borderRadius: '12px',
          shadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
        },
        title: {
          fontSize: '2rem',
          color: '#1A1A1A',
          marginBottom: '1.5rem'
        },
        content: {
          fontSize: '1.125rem',
          lineHeight: '1.8',
          color: '#4A4A4A'
        }
      },

      awards: {
        background: '#F8F9FA',
        padding: '6rem 0',
        title: {
          fontSize: '2.5rem',
          color: '#1A1A1A',
          marginBottom: '3rem',
          textAlign: 'center'
        },
        grid: {
          columns: 'repeat(3, 1fr)',
          gap: '2rem'
        },
        award: {
          background: '#FFFFFF',
          padding: '2rem',
          borderRadius: '8px',
          shadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
          imageSize: '80px'
        }
      }

    },
    shop: {
      filters: {
        position: 'top',
        width: '100%'
      },
      products: {
        grid: {
          columns: 3,
          gap: '2rem'
        },
        card: {
          ratio: '3/4',
          padding: '1.5rem'
        }
      },
      featuredCollections: {
        background: '#FFFFFF',
        padding: '4rem 0',
        title: {
          fontSize: '2.25rem',
          color: '#1A1A1A',
          marginBottom: '3rem',
          textAlign: 'center'
        },
        grid: {
          columns: 'repeat(3, 1fr)',
          gap: '2rem'
        },
        card: {
          height: '400px',
          background: '#F8F9FA',
          borderRadius: '12px',
          shadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          overlay: {
            background: 'rgba(0, 0, 0, 0.4)',
            color: '#FFFFFF'
          }
        }
      },

      trendingCategories: {
        background: '#F8F9FA',
        padding: '3rem 0',
        title: {
          fontSize: '1.75rem',
          color: '#1A1A1A',
          marginBottom: '2rem'
        },
        list: {
          gap: '1rem',
          itemPadding: '1rem 2rem',
          itemBackground: '#FFFFFF',
          itemBorder: '1px solid #E5E5E5',
          itemRadius: '8px',
          activeBackground: '#1A1A1A',
          activeColor: '#FFFFFF'
        }
      }
    },
    cart: {
      layout: {
        columns: '2fr 1fr',
        gap: '2rem'
      },
      summary: {
        width: '100%',
        padding: '2rem'
      }
    },
    categories: {
      grid: {
        columns: 3,
        gap: '2rem'
      },
      card: {
        ratio: '16/9',
        overlay: 'rgba(26,26,26,0.4)'
      }
    }
  },

  components: {
    button: {
      sizes: {
        small: {
          padding: '0.5rem 1rem',
          fontSize: '0.875rem'
        },
        medium: {
          padding: '0.75rem 1.5rem',
          fontSize: '1rem'
        },
        large: {
          padding: '1rem 2rem',
          fontSize: '1.125rem'
        }
      },
      variants: {
        primary: {
          background: '#C9A87D',
          color: '#FFFFFF',
          hover: '#D4AF37'
        },
        secondary: {
          background: 'transparent',
          color: '#C9A87D',
          border: '1px solid #C9A87D'
        },
        text: {
          color: '#1A1A1A',
          hover: '#C9A87D'
        }
      }
    },
    card: {
      padding: '2rem',
      background: '#FFFFFF',
      shadow: '0 4px 12px rgba(0,0,0,0.1)',
      hover: {
        transform: 'translateY(-4px)',
        shadow: '0 8px 24px rgba(0,0,0,0.15)'
      }
    },
    input: {
      height: '3rem',
      padding: '0 1rem',
      border: '1px solid #E5E5E5',
      focus: {
        borderColor: '#C9A87D',
        shadow: '0 0 0 2px rgba(201,168,125,0.2)'
      }
    },
    navbar: {
      height: '5rem',
      background: '#FFFFFF',
      sticky: true,
      links: {
        spacing: '2rem',
        color: '#1A1A1A'
      }
    },
    footer: {
      background: '#1A1A1A',
      padding: '6rem 2rem',
      grid: {
        columns: 4,
        gap: '2rem'
      }
    }
  },
  content: {
    home: {
      heroTitle: "Luxury Redefined",
      heroDescription: "Discover curated collections of premium luxury items",
      statsCustomers: "10,000+",
      statsCustomersLabel: "Happy Customers",
      statsProducts: "500+",
      statsProductsLabel: "Premium Products",
      statsCountries: "50+",
      statsCountriesLabel: "Countries Served",
      brandStoryTitle: "Our Story",
      brandStoryText: "Crafting luxury experiences since 1990..."
    },
    about: {
      heroTitle: "Our Legacy of Excellence",
      heroSubtitle: "Crafting exceptional luxury experiences since our inception",
      storyTitle: "Our Journey",
      storyParagraph1: "Founded with a vision to redefine luxury retail...",
      storyParagraph2: "Our team of passionate entrepreneurs...",
      storyParagraph3: "Today, we serve thousands of customers globally...",
      missionTitle: "Our Mission",
      missionText: "To redefine luxury through innovative design...",
      visionTitle: "Our Vision",
      visionText: "To be the global leader in luxury e-commerce...",
      teamTitle: "Meet Our Team",
      teamSubtitle: "The passionate people behind our success",
      teamMembers: [
        {
          name: "Sarah Johnson",
          role: "Founder & CEO",
          description: "Passionate about bringing quality products...",
          imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2670&auto=format&fit=crop"
        },
        {
          name: "John Doe",
          role: "Co-Founder & CTO",
          description: "Passionate about bringing quality products...",
          imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2670&auto=format&fit=crop"
        },
        {
          name: "Jane Doe",
          role: "Co-Founder & CMO",
          description: "Passionate about bringing quality products...",
          imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2670&auto=format&fit=crop"
        }
      ]
    },
    shop: {
      heroTitle: "Luxury Collection",
      heroSubtitle: "Discover our curated selection of premium items",
      featuredTitle: "Featured Collections",
      featuredSubtitle: "Handpicked items that represent the best of our collection"
    },
    categories: {
      pageTitle: "Shop by Categories",
      pageDescription: "Browse our carefully curated collections...",
      ctaTitle: "Can't Find What You're Looking For?",
      ctaDescription: "Browse our complete product catalog..."
    },
    cart: {
      emptyTitle: "Your Cart is Empty",
      emptyDescription: "Looks like you haven't added any items to your cart yet."
    }
  }
};