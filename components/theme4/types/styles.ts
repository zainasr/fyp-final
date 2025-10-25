// theme4/types/styles.ts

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
      textAlign: "left" | "center" | "right";
    };
    featuresBar: {
      background: string;
      padding: string;
      features: Array<{
        icon: string;
        title: string;
        subtitle: string;
      }>;
    };
    featuredProducts: {
      padding: string;
      background: string;
      badge: {
        text: string;
        background: string;
        color: string;
      };
      title: string;
      subtitle: string;
      grid: {
        columns: number;
        gap: string;
      };
    };
    brandStory: {
      height: string;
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
      values: {
        gap: string;
        columns: string;
      };
    };
    trendingCategories: {
      padding: string;
      background: string;
      title: string;
      subtitle: string;
      cardHeight: string;
      categoryImages: {
        [key: string]: string;
      };
    };
    youtubeVideo: {
      padding: string;
      background: string;
      badge: {
        text: string;
        background: string;
        color: string;
      };
      title: string;
      subtitle: string;
      videoUrl: string;
      videoAspectRatio: string;
      maxWidth: string;
    };
  };

  about: {
    story: {
      padding: string;
      background: string;
      layout: string;
      image: {
        url: string;
        position: string;
        borderRadius: string;
      };
      stats: Array<{
        value: string;
        label: string;
        icon: string;
      }>;
    };
    mission: {
      padding: string;
      background: string;
      cards: Array<{
        type: string;
        icon: string;
        iconBackground: string;
      }>;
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
    cta: {
      padding: string;
      background: string;
      title: string;
      subtitle: string;
      buttonText: string;
      buttonLink: string;
    };
  };

  shop: {
    topBanner: {
      padding: string;
      background: string;
      text: string;
      textColor: string;
      fontSize: string;
    };
    breadcrumb: {
      padding: string;
      fontSize: string;
      color: string;
      separator: string;
    };
    sidebar: {
      width: string;
      background: string;
      padding: string;
      sticky: boolean;
      top: string;
      title: {
        fontSize: string;
        color: string;
        marginBottom: string;
        fontWeight: number;
      };
      searchPlaceholder: string;
    };
    mainContent: {
      padding: string;
      background: string;
    };
    viewToggle: {
      options: Array<{
        value: string;
        icon: string;
        label: string;
      }>;
    };
    resultsHeader: {
      background: string;
      padding: string;
      borderBottom: string;
    };
    filters: {
      position: "top" | "side";
      width: string;
    };
    products: {
      padding: string;
      background: string;
      grid: {
        columns: number;
        gap: string;
      };
      list: {
        gap: string;
        imageWidth: string;
      };
      card: {
        ratio: string;
        padding: string;
      };
    };
    sortOptions: Array<{
      value: string;
      label: string;
    }>;
    emptyState: {
      icon: string;
      title: string;
      description: string;
      buttonText: string;
    };
    featuredBanner: {
      padding: string;
      background: string;
      title: string;
      subtitle: string;
      ctaText: string;
      ctaLink: string;
      image: string;
    };
    trendingCategories: {
      background: string;
      padding: string;
      title: {
        fontSize: string;
        color: string;
        marginBottom: string;
      };
      list: {
        gap: string;
        itemPadding: string;
        itemBackground: string;
        itemBorder: string;
        itemRadius: string;
        activeBackground: string;
        activeColor: string;
        activeBorder: string;
      };
    };
  };

  cart: {
    header: {
      padding: string;
      background: string;
    };
    itemsList: {
      background: string;
      padding: string;
      borderRadius: string;
      gap: string;
    };
    item: {
      padding: string;
      background: string;
      borderRadius: string;
      imageSize: string;
    };
    summary: {
      position: string;
      background: string;
      padding: string;
      borderRadius: string;
      sticky: boolean;
    };
    progressBar: {
      height: string;
      background: string;
      filledBackground: string;
      borderRadius: string;
    };
    emptyState: {
      icon: string;
      iconSize: string;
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
    sidebar: {
      width: string;
      background: string;
      padding: string;
      sticky: boolean;
      title: {
        fontSize: string;
        marginBottom: string;
      };
    };
    grid: {
      columns: number;
      gap: string;
    };
    card: {
      height: string;
      ratio: string;
      overlay: string;
      hoverOverlay: string;
    };
    featuredSection: {
      padding: string;
      background: string;
      title: {
        fontSize: string;
        marginBottom: string;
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
    hover: {
      transform: string;
      shadow: string;
    };
  };
  input: {
    height: string;
    padding: string;
    border: string;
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
    padding: string;
    logo: {
      fontSize: string;
      fontWeight: number;
      color: string;
      icon: string;
    };
    links: {
      spacing: string;
      color: string;
      hoverColor: string;
      fontSize: string;
      fontWeight: number;
    };
    search: {
      enabled: boolean;
      placeholder: string;
      background: string;
      borderColor: string;
      focusBorderColor: string;
    };
    cart: {
      iconSize: string;
      badgeBackground: string;
      badgeColor: string;
      hoverBackground: string;
    };
    mobile: {
      breakpoint: string;
      menuBackground: string;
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
  topbar: {
    height: string;
    background: string;
    color: string;
    fontSize: string;
    padding: string;
  };
}

// 5. Content Types
export interface Theme4Content {
  topbar: {
    message: string;
    link: string;
  };
  home: {
    heroTitle: string;
    heroDescription: string;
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

// 6. Main Theme Type
export interface Theme4 {
  layout: Layout;
  visuals: Visuals;
  pages: PageStyles;
  components: ComponentStyles;
  content: Theme4Content;
  navbar: {
    height: string;
    background: string;
    sticky: boolean;
    shadow: string;
    padding: string;
    logo: {
      fontSize: string;
      fontWeight: number;
      color: string;
      icon: string;
    };
    links: {
      spacing: string;
      color: string;
      hoverColor: string;
      fontSize: string;
      fontWeight: number;
    };
    search: {
      enabled: boolean;
      placeholder: string;
      background: string;
      borderColor: string;
      focusBorderColor: string;
    };
    cart: {
      iconSize: string;
      badgeBackground: string;
      badgeColor: string;
      hoverBackground: string;
    };
    mobile: {
      breakpoint: string;
      menuBackground: string;
    };
  };
}