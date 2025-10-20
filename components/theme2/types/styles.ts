// theme2/types/styles.ts

// 1. Core Layout Types
export interface Layout {
    container: {
      width: string
      padding: string
      maxWidth: string
    }
    grid: {
      gap: string
      columns: string
    }
    section: {
      padding: {
        top: string
        bottom: string
        horizontal: string
      }
      margin: {
        top: string
        bottom: string
      }
    }
  }
  
  // 2. Visual Styles
  export interface Visuals {
    colors: {
      brand: {
        primary: string
        secondary: string
        accent: string
      }
      text: {
        primary: string
        secondary: string
        inverse: string
      }
      background: {
        main: string
        alt: string
        dark: string
      }
      state: {
        success: string
        error: string
        warning: string
      }
    }
    typography: {
      fonts: {
        heading: string
        body: string
      }
      sizes: {
        title: string
        subtitle: string
        heading: string
        body: string
        small: string
      }
      weights: {
        normal: number
        bold: number
      }
    }
    effects: {
      shadows: {
        small: string
        medium: string
        large: string
      }
      radius: {
        small: string
        medium: string
        large: string
      }
      transitions: {
        fast: string
        normal: string
      }
    }
  }
  
  // 3. Page-Specific Styles
  export interface PageStyles {
    home: {
      hero: {
        height: string
        overlay: string
        textAlign: 'left' | 'center' | 'right'
      }
      features: {
        columns: number
        spacing: string
        iconSize: string
      }
      products: {
        grid: {
          columns: number
          gap: string
        }
        card: {
          ratio: string
          padding: string
        }
      }
      brandStory: {
        height: string
        padding: string
        background: string
        textAlign: string
        title: {
          fontSize: string
          color: string
          marginBottom: string
        }
        content: {
          maxWidth: string
          fontSize: string
          lineHeight: string
        }
        values: {
          gap: string
          columns: string
        }
      }
      trendingProducts: {
        padding: string
        background: string
        title: {
          fontSize: string
          color: string
          marginBottom: string
        }
        grid: {
          gap: string
          columns: string
        }
        card: {
          background: string
          padding: string
          borderRadius: string
          shadow: string
        }
      }
    }
    about: {
      header: {
        height: string
        spacing: string
      }
      story: {
        layout: 'grid' | 'flex'
        imageSize: string
      }
      team: {
        grid: {
          columns: number
          gap: string
        }
        card: {
          width: string
          imageSize: string
        }
      }
      missionVision: {
        background: string
        padding: string
        gap: string
        card: {
          background: string
          padding: string
          borderRadius: string
          shadow: string
        }
        title: {
          fontSize: string
          color: string
          marginBottom: string
        }
        content: {
          fontSize: string
          lineHeight: string
          color: string
        }
      }
      
      awards: {
        background: string
        padding: string
        title: {
          fontSize: string
          color: string
          marginBottom: string
          textAlign: string
        }
        grid: {
          columns: string
          gap: string
        }
        award: {
          background: string
          padding: string
          borderRadius: string
          shadow: string
          imageSize: string
        }
      }
    }
    shop: {
      filters: {
        position: 'top' | 'side'
        width: string
      }
      products: {
        grid: {
          columns: number
          gap: string
        }
        card: {
          ratio: string
          padding: string
        }
      }
      featuredCollections: {
        background: string
        padding: string
        title: {
          fontSize: string
          color: string
          marginBottom: string
          textAlign: string
        }
        grid: {
          columns: string
          gap: string
        }
        card: {
          height: string
          background: string
          borderRadius: string
          shadow: string
          overlay: {
            background: string
            color: string
          }
        }
      }
      
      trendingCategories: {
        background: string
        padding: string
        title: {
          fontSize: string
          color: string
          marginBottom: string
        }
        list: {
          gap: string
          itemPadding: string
          itemBackground: string
          itemBorder: string
          itemRadius: string
          activeBackground: string
          activeColor: string
        }
      }
    }
    cart: {
      layout: {
        columns: string
        gap: string
      }
      summary: {
        width: string
        padding: string
      }
    }
    categories: {
      grid: {
        columns: number
        gap: string
      }
      card: {
        ratio: string
        overlay: string
      }
    }
  }
  
  // 4. Component Styles
  export interface ComponentStyles {
    button: {
      sizes: {
        small: {
          padding: string
          fontSize: string
        }
        medium: {
          padding: string
          fontSize: string
        }
        large: {
          padding: string
          fontSize: string
        }
      }
      variants: {
        primary: {
          background: string
          color: string
          hover: string
        }
        secondary: {
          background: string
          color: string
          border: string
        }
        text: {
          color: string
          hover: string
        }
      }
    }
    card: {
      padding: string
      background: string
      shadow: string
      hover: {
        transform: string
        shadow: string
      }
    }
    input: {
      height: string
      padding: string
      border: string
      focus: {
        borderColor: string
        shadow: string
      }
    }
    navbar: {
      height: string
      background: string
      sticky: boolean
      links: {
        spacing: string
        color: string
      }
    }
    footer: {
      background: string
      padding: string
      grid: {
        columns: number
        gap: string
      }
    }
  }

  export interface Theme2Content {
    home: {
      heroTitle: string
      heroDescription: string
      statsCustomers: string
      statsCustomersLabel: string
      statsProducts: string
      statsProductsLabel: string
      statsCountries: string
      statsCountriesLabel: string
      brandStoryTitle: string
      brandStoryText: string
    }
    about: {
      heroTitle: string
      heroSubtitle: string
      storyTitle: string
      storyParagraph1: string
      storyParagraph2: string
      storyParagraph3: string
      missionTitle: string
      missionText: string
      visionTitle: string
      visionText: string
      teamTitle: string
      teamSubtitle: string
      teamMembers: Array<{
        name: string
        role: string
        description: string
        imageUrl: string
      }>
    }
    shop: {
      heroTitle: string
      heroSubtitle: string
      featuredTitle: string
      featuredSubtitle: string
    }
    categories: {
      pageTitle: string
      pageDescription: string
      ctaTitle: string
      ctaDescription: string
    }
    cart: {
      emptyTitle: string
      emptyDescription: string
    }
  }
  
  // 5. Main Theme Type
  export interface Theme2 {
    layout: Layout
    visuals: Visuals
    pages: PageStyles
    components: ComponentStyles
    content: Theme2Content
  }