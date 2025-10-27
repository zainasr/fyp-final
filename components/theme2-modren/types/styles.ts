// theme2-modern/types/styles.ts

// 1. Core Layout Types
export interface Layout {
    container: {
      width: string;
      padding: string;
      maxWidth: string;
    };
    grid: {
      gap: string;
      columns: string;
    };
    section: {
      padding: {
        top: string;
        bottom: string;
        horizontal: string;
      };
      margin: {
        top: string;
        bottom: string;
      };
    };
  }
  
  // 2. Visual Styles
  export interface Visuals {
    colors: {
      brand: {
        primary: string;
        secondary: string;
        accent: string;
      };
      text: {
        primary: string;
        secondary: string;
        inverse: string;
      };
      background: {
        main: string;
        alt: string;
        dark: string;
      };
      state: {
        success: string;
        error: string;
        warning: string;
      };
    };
    typography: {
      fonts: {
        heading: string;
        body: string;
      };
      sizes: {
        title: string;
        subtitle: string;
        heading: string;
        body: string;
        small: string;
      };
      weights: {
        normal: number;
        medium: number;
        semibold: number;
        bold: number;
      };
    };
    effects: {
      shadows: {
        small: string;
        medium: string;
        large: string;
      };
      radius: {
        small: string;
        medium: string;
        large: string;
      };
      transitions: {
        fast: string;
        normal: string;
        slow: string;
      };
    };
  }
  
  // 3. Page-Specific Styles
  export interface PageStyles {
    home: {
      hero: {
        height: string;
        overlay: string;
        textAlign: 'left' | 'center' | 'right';
      };
      trustBadges: {
        background: string;
        padding: string;
        items: Array<{
          icon: string;
          title: string;
          description: string;
        }>;
      };
      featuredProducts: {
        padding: string;
        background: string;
        title: string;
        subtitle: string;
        badge: {
          text: string;
          background: string;
          color: string;
        };
        grid: {
          columns: number;
          gap: string;
        };
      };
      categoryShowcase: {
        padding: string;
        background: string;
        title: string;
        subtitle: string;
        grid: {
          columns: number;
          gap: string;
        };
        card: {
          height: string;
          overlay: string;
          hoverOverlay: string;
        };
        categoryImages: {
          [key: string]: string;
        };
      };
      brandStory: {
        padding: string;
        background: string;
        textAlign: string;
        title: {
          fontSize: string;
          color: string;
          marginBottom: string;
        };
        content: {
          maxWidth: string;
          fontSize: string;
          lineHeight: string;
        };
      };
      testimonials: {
        padding: string;
        background: string;
        title: string;
        subtitle: string;
        items: Array<{
          name: string;
          role: string;
          image: string;
          rating: number;
          text: string;
        }>;
      };
      stats: {
        padding: string;
        background: string;
        items: Array<{
          value: string;
          label: string;
          icon: string;
        }>;
      };
      uspSection: {
        padding: string;
        background: string;
        title: string;
        subtitle: string;
        items: Array<{
          icon: string;
          title: string;
          description: string;
        }>;
      };
    };
    about: {
      hero: {
        height: string;
        background: string;
        overlay: string;
      };
      story: {
        padding: string;
        background: string;
        layout: 'two-column' | 'centered';
        image: {
          url: string;
          position: 'left' | 'right';
          borderRadius: string;
        };
      };
      timeline: {
        padding: string;
        background: string;
        title: string;
        subtitle: string;
        events: Array<{
          year: string;
          title: string;
          description: string;
          icon: string;
        }>;
      };
      missionVision: {
        padding: string;
        background: string;
        gap: string;
        card: {
          background: string;
          padding: string;
          borderRadius: string;
          shadow: string;
        };
      };
      values: {
        padding: string;
        background: string;
        title: string;
        subtitle: string;
        items: Array<{
          icon: string;
          title: string;
          description: string;
          color: string;
        }>;
      };
      team: {
        padding: string;
        background: string;
        title: string;
        subtitle: string;
        grid: {
          columns: number;
          gap: string;
        };
        card: {
          imageSize: string;
        };
      };
      awards: {
        padding: string;
        background: string;
        title: string;
        grid: {
          columns: number;
          gap: string;
        };
        award: {
          background: string;
          padding: string;
          borderRadius: string;
          shadow: string;
          imageSize: string;
        };
      };
      ctaBanner: {
        padding: string;
        background: string;
        title: string;
        subtitle: string;
        buttonText: string;
      };
    };
    shop: {
      hero: {
        height: string;
        background: string;
        overlay: string;
      };
      filters: {
        position: 'top' | 'side';
        width: string;
        background: string;
        padding: string;
        sticky: boolean;
      };
      products: {
        padding: string;
        background: string;
        grid: {
          columns: number;
          gap: string;
        };
        card: {
          ratio: string;
          padding: string;
        };
      };
      featuredBanner: {
        padding: string;
        background: string;
        title: string;
        description: string;
        image: string;
      };
      emptyState: {
        icon: string;
        title: string;
        description: string;
      };
    };
    categories: {
      header: {
        padding: string;
        background: string;
        title: {
          fontSize: string;
          color: string;
          marginBottom: string;
        };
        subtitle: {
          fontSize: string;
          color: string;
        };
      };
      grid: {
        columns: number;
        gap: string;
      };
      card: {
        height: string;
        overlay: string;
        hoverOverlay: string;
        borderRadius: string;
      };
      featuredCategory: {
        padding: string;
        background: string;
        title: string;
      };
    };
    cart: {
      header: {
        padding: string;
        background: string;
      };
      layout: {
        columns: string;
        gap: string;
      };
      items: {
        background: string;
        padding: string;
        borderRadius: string;
        gap: string;
      };
      summary: {
        background: string;
        padding: string;
        borderRadius: string;
        sticky: boolean;
        top: string;
      };
      emptyState: {
        icon: string;
        iconSize: string;
        title: string;
        description: string;
      };
      recommendedProducts: {
        padding: string;
        background: string;
        title: string;
        grid: {
          columns: number;
          gap: string;
        };
      };
    };
  }
  
  // 4. Component Styles
  export interface ComponentStyles {
    button: {
      sizes: {
        small: {
          padding: string;
          fontSize: string;
        };
        medium: {
          padding: string;
          fontSize: string;
        };
        large: {
          padding: string;
          fontSize: string;
        };
      };
      variants: {
        primary: {
          background: string;
          color: string;
          hover: string;
        };
        secondary: {
          background: string;
          color: string;
          border: string;
          hover: string;
        };
        outline: {
          background: string;
          color: string;
          border: string;
          hover: string;
        };
        text: {
          color: string;
          hover: string;
        };
      };
    };
    card: {
      padding: string;
      background: string;
      shadow: string;
      borderRadius: string;
      hover: {
        transform: string;
        shadow: string;
      };
    };
    input: {
      height: string;
      padding: string;
      border: string;
      borderRadius: string;
      focus: {
        borderColor: string;
        shadow: string;
      };
    };
    navbar: {
      height: string;
      background: string;
      sticky: boolean;
      shadow: string;
      links: {
        spacing: string;
        color: string;
        hoverColor: string;
        fontSize: string;
        fontWeight: number;
      };
    };
    footer: {
      background: string;
      padding: string;
      grid: {
        columns: number;
        gap: string;
      };
    };
  }
  
  // 5. Theme Images
  export interface ThemeImages {
    home: {
      hero: {
        background: string;
      };
      brandStory: {
        image: string;
      };
    };
    about: {
      hero: {
        background: string;
      };
      story: {
        image: string;
      };
      awards: {
        images: string[];
      };
    };
    shop: {
      hero: {
        background: string;
      };
      featuredBanner: {
        image: string;
      };
    };
  }
  
  // 6. Theme Content
  export interface Theme2Content {
    home: {
      heroTitle: string;
      heroDescription: string;
      heroButtons: {
        primary: string;
        secondary: string;
      };
      brandStoryTitle: string;
      brandStoryText: string;
    };
    about: {
      heroTitle: string;
      heroSubtitle: string;
      storyTitle: string;
      storyParagraph1: string;
      storyParagraph2: string;
      storyParagraph3: string;
      missionTitle: string;
      missionText: string;
      visionTitle: string;
      visionText: string;
      teamTitle: string;
      teamSubtitle: string;
      teamMembers: Array<{
        name: string;
        role: string;
        description: string;
        imageUrl: string;
      }>;
    };
    shop: {
      heroTitle: string;
      heroSubtitle: string;
      featuredTitle: string;
      featuredSubtitle: string;
    };
    categories: {
      pageTitle: string;
      pageDescription: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    cart: {
      emptyTitle: string;
      emptyDescription: string;
    };
  }
  
  // 7. Main Theme Type
  export interface Theme2 {
    layout: Layout;
    visuals: Visuals;
    pages: PageStyles;
    components: ComponentStyles;
    images: ThemeImages;
    content: Theme2Content;
  }