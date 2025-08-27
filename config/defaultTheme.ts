import { ThemeConfig } from '../types/styles';

// Default theme configuration with modern, responsive styling
export const defaultTheme: ThemeConfig = {
  // Brand and Content Configuration
  brand: {
    logoText: 'ShopHub',
    tagline: 'Your Premier Shopping Destination'
  },
  
  sizing: {
    heights: {
        navbar: '4rem',
        hero: '100vh',
        footer: 'auto',
        button: {
          small: '2rem',
          medium: '2.5rem',
          large: '3rem'
        }
      },
    textSizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      heroTitle: 'clamp(2.5rem, 5vw, 4.5rem)',
      heroSubtitle: 'clamp(1.125rem, 2vw, 1.25rem)',
      sectionTitle: 'clamp(1.875rem, 4vw, 2.25rem)',
      cardTitle: '1.25rem',
        cardPrice: '1.125rem',
        buttonText: '1rem',
        footerTitle: '1.5rem',
        navbarLogo: '1.75rem',
        navbarIcon: '2rem',
        navbarLink: '1.125rem'
    },
    fontWeights: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
      '2xl': '3rem',
        '3xl': '4rem',
        containerPadding: '2rem'
    }
  },
  
  content: {
    home: {
      heroTitle: 'Discover Amazing Products',
      heroSubtitle: 'Shop the latest trends and find everything you need in one place',
      heroDescription: 'From fashion to electronics, home goods to beauty products - we have it all at unbeatable prices.',
      featuredProductsTitle: 'Featured Products',
      featuredProductsSubtitle: 'Discover our handpicked selection of premium products',
      categoriesTitle: 'Shop by Category',
      categoriesSubtitle: 'Explore our diverse range of product categories',
      statsDelivered: '10,000+',
      statsDeliveredLabel: 'Products Delivered',
      statsCustomers: '5,000+',
      statsCustomersLabel: 'Happy Customers',
      statsRating: '4.9/5',
      statsRatingLabel: 'Customer Rating',
      statsProducts: '500+',
      statsProductsLabel: 'Products',
      statsCountries: '50+',
      statsCountriesLabel: 'Countries',
      featuredTitle: 'Featured Products',
      featuredSubtitle: 'Discover our handpicked selection of premium products'
    },
    about: {
      title: 'About ShopHub',
      subtitle: 'Your trusted e-commerce partner since 2020',
      description: 'We are passionate about providing exceptional shopping experiences with quality products, competitive prices, and outstanding customer service.',
      heroTitle: 'About ShopHub',
      heroSubtitle: 'We\'re passionate about bringing you the best products from around the world, with exceptional service and unbeatable prices.',
      storyTitle: 'Our Story',
      storyParagraph1: 'Founded in 2020, ShopHub began as a small startup with a big vision: to create the ultimate online shopping destination where quality meets convenience.',
      storyParagraph2: 'Our team of passionate entrepreneurs and tech enthusiasts worked tirelessly to curate the best products from around the world, ensuring that every item in our catalog meets our strict quality standards.',
      storyParagraph3: 'Today, we serve thousands of customers globally, and we\'re just getting started. Our commitment to excellence and customer satisfaction drives everything we do.',
      teamTitle: 'Meet Our Team',
      teamSubtitle: 'The passionate people behind ShopHub who make it all possible',
      teamMembers: [
        {
          name: 'Sarah Johnson',
          role: 'Founder & CEO',
          description: 'Passionate about bringing quality products to customers worldwide.',
          imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face'
        },
        {
          name: 'Michael Chennn',
          role: 'Head of Product',
          description: 'Expert in curating the best products for our customers.',
          imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
        },
        {
          name: 'Emily Rodriguez',
          role: 'Customer Success',
          description: 'Dedicated to ensuring every customer has an amazing experience.',
          imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
        },
        {
          name: 'David Kim',
          role: 'Operations Manager',
          description: 'Ensures smooth operations and fast delivery worldwide.',
          imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
        }
      ],
      missionTitle: 'Our Mission',
      missionText: 'To make online shopping accessible, enjoyable, and reliable for everyone.',
      visionTitle: 'Our Vision',
      visionText: 'To become the leading e-commerce platform that connects customers with the products they love.',
      valuesTitle: 'Our Values',
      valuesText: 'Quality, integrity, customer satisfaction, and innovation drive everything we do.'
    },
    footer: {
      companyDescription: 'Your premier destination for quality products and exceptional shopping experiences. Discover amazing deals and find everything you need in one place.',
      contactAddress: '123 Shopping Street, Commerce City, CC 12345',
      contactPhone: '(555) 123-4567',
      contactEmail: 'hello@shophub.com',
      quickLinksTitle: 'Quick Links',
      customerServiceTitle: 'Customer Service',
      newsletterTitle: 'Stay Connected',
      newsletterDescription: 'Subscribe to our newsletter for exclusive deals, new arrivals, and shopping tips!',
      followUsTitle: 'Follow Us',
      copyrightText: 'All rights reserved. Made with ❤️ for amazing shoppers.',
      paymentMethodsText: 'We Accept:'
    }
  },
  navbar: {
    backgroundColor: '#DEC0C0FF',
    padding: '1rem 2rem',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    color: '#333333',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
  },
  
  button: {
    backgroundColor: '#007bff',
    color: '#ffffff',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    border: 'none',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    padding: '1.5rem',
    margin: '1rem',
    border: '1px solid #f0f0f0'
  },
  
  hero: {
    backgroundColor: '#f8f9fa',
    backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    minHeight: '60vh',
    padding: '4rem 2rem',
    textAlign: 'center',
    color: '#ffffff'
  },
  
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    padding: '2rem',
    margin: '0 auto'
  },
  
  footer: {
    backgroundColor: '#2c3e50',
    color: '#ecf0f1',
    padding: '3rem 2rem 2rem',
    textAlign: 'center',
    borderTop: '4px solid #3498db'
  },
  
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem'
  },
  
  typography: {
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    fontSize: '1rem',
    fontWeight: '400',
    lineHeight: '1.6',
    color: '#333333',
    margin: '0 0 1rem 0'
  },
  
  form: {
    backgroundColor: '#ffffff',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e9ecef'
  },
  
  input: {
    padding: '0.75rem 1rem',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    fontSize: '1rem',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    backgroundColor: '#ffffff',
    color: '#333333',
    outline: 'none'
  },
  
  pageSection: {
    backgroundColor: '#f8f9fa',
    padding: '6rem 2rem',
    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
  },
  
  categoryCard: {
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    padding: '2rem',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    titleColor: '#1f2937',
    descriptionColor: '#64748b'
  },
  
  feature: {
    iconBackgroundColor: '#007bff',
    iconColor: '#ffffff',
    titleColor: '#333333',
    descriptionColor: '#666666'
  }
};

// Alternative theme configurations
export const darkTheme: ThemeConfig = {
  ...defaultTheme,
  navbar: {
    ...defaultTheme.navbar,
    backgroundColor: '#1a1a1a',
    color: '#ffffff',
    boxShadow: '0 2px 10px rgba(255, 255, 255, 0.1)'
  },
  card: {
    ...defaultTheme.card,
    backgroundColor: '#2d2d2d',
    border: '1px solid #404040'
  },
  typography: {
    ...defaultTheme.typography,
    color: '#ffffff'
  },
  form: {
    ...defaultTheme.form,
    backgroundColor: '#2d2d2d',
    border: '1px solid #404040'
  },
  input: {
    ...defaultTheme.input,
    backgroundColor: '#1a1a1a',
    color: '#ffffff',
    border: '2px solid #404040'
  },
  pageSection: {
    ...defaultTheme.pageSection,
    backgroundColor: '#1a1a1a',
    background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
  },
  categoryCard: {
    ...defaultTheme.categoryCard,
    backgroundColor: '#2d2d2d',
    border: '1px solid #404040',
    titleColor: '#ffffff',
    descriptionColor: '#cccccc'
  },
  feature: {
    ...defaultTheme.feature,
    titleColor: '#ffffff',
    descriptionColor: '#cccccc'
  }
};

export const minimalTheme: ThemeConfig = {
  ...defaultTheme,
  navbar: {
    ...defaultTheme.navbar,
    backgroundColor: '#ffffff',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    padding: '1rem'
  },
  button: {
    ...defaultTheme.button,
    backgroundColor: '#000000',
    borderRadius: '4px',
    padding: '0.5rem 1rem'
  },
  card: {
    ...defaultTheme.card,
    borderRadius: '4px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    border: '1px solid #e0e0e0'
  },
  pageSection: {
    ...defaultTheme.pageSection,
    backgroundColor: '#ffffff',
    background: '#ffffff'
  },
  categoryCard: {
    ...defaultTheme.categoryCard,
    borderRadius: '4px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    border: '1px solid #e0e0e0'
  }
};

// Export available themes
export const availableThemes = {
  default: defaultTheme,
  dark: darkTheme,
  minimal: minimalTheme
};