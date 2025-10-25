// theme4/config/theme4Config.ts
import { Theme4 } from "../types/styles";

export const theme4Config: Theme4 = {
  layout: {
    container: {
      width: "100%",
      padding: "0 1.5rem",
      maxWidth: "1280px",
    },
    grid: {
      gap: "1.5rem",
      columns: "repeat(12, 1fr)",
    },
    section: {
      padding: {
        top: "5rem",
        bottom: "5rem",
        horizontal: "1.5rem",
      },
      margin: {
        top: "3rem",
        bottom: "3rem",
      },
    },
  },

  visuals: {
    colors: {
      brand: {
        primary: "#7C3AED",
        secondary: "#5B21B6",
        accent: "#F59E0B",
      },
      text: {
        primary: "#1E1B4B",
        secondary: "#64748B",
        inverse: "#FFFFFF",
      },
      background: {
        main: "#FFFFFF",
        alt: "#F8F7FF",
        dark: "#1E1B4B",
      },
      state: {
        success: "#10B981",
        error: "#EF4444",
        warning: "#F59E0B",
      },
    },
    typography: {
      fonts: {
        heading: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        body: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      },
      sizes: {
        title: "clamp(2.5rem, 6vw, 4.5rem)",
        subtitle: "clamp(1.25rem, 3vw, 2rem)",
        heading: "clamp(1.5rem, 2.5vw, 2rem)",
        body: "1rem",
        small: "0.875rem",
      },
      weights: {
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
      },
    },
    effects: {
      shadows: {
        small: "0 1px 3px rgba(124,58,237,0.1), 0 1px 2px rgba(124,58,237,0.06)",
        medium: "0 4px 6px rgba(124,58,237,0.07), 0 2px 4px rgba(124,58,237,0.05)",
        large: "0 10px 15px rgba(124,58,237,0.1), 0 4px 6px rgba(124,58,237,0.05)",
      },
      radius: {
        small: "8px",
        medium: "12px",
        large: "20px",
      },
      transitions: {
        fast: "all 0.15s ease",
        normal: "all 0.3s ease",
        slow: "all 0.5s ease",
      },
    },
  },

  pages: {
    home: {
      hero: {
        height: "90vh",
        overlay: "linear-gradient(135deg, rgba(124,58,237,0.95) 0%, rgba(91,33,182,0.9) 100%)",
        textAlign: "center",
      },
      featuresBar: {
        background: "#F8F7FF",
        padding: "2rem 0",
        features: [
          {
            icon: "🚚",
            title: "FREE SHIPPING",
            subtitle: "On Orders Over $50",
          },
          {
            icon: "↩️",
            title: "FREE RETURNS",
            subtitle: "30 Days Money Back",
          },
          {
            icon: "🔒",
            title: "SECURE PAYMENT",
            subtitle: "100% Protected",
          },
          {
            icon: "💎",
            title: "QUALITY GUARANTEE",
            subtitle: "Premium Products",
          },
        ],
      },
      featuredProducts: {
        padding: "5rem 0",
        background: "linear-gradient(to bottom, #FFFFFF 0%, #F8F7FF 100%)",
        badge: {
          text: "✨ Curated Selection",
          background: "rgba(124, 58, 237, 0.1)",
          color: "#7C3AED",
        },
        title: "Featured Products",
        subtitle: "Handpicked favorites just for you",
        grid: {
          columns: 4,
          gap: "1.5rem",
        },
      },
      brandStory: {
        height: "auto",
        padding: "6rem 0",
        background: "linear-gradient(to bottom, #F8F7FF 0%, #FFFFFF 100%)",
        textAlign: "center",
        title: {
          fontSize: "2.5rem",
          color: "#1E1B4B",
          marginBottom: "1.5rem",
        },
        content: {
          maxWidth: "700px",
          fontSize: "1.125rem",
          lineHeight: "1.75",
        },
        values: {
          gap: "2rem",
          columns: "repeat(3, 1fr)",
        },
      },
      trendingCategories: {
        padding: "5rem 0",
        background: "#FFFFFF",
        title: "Trending Categories",
        subtitle: "Discover what's popular right now",
        cardHeight: "350px",
        categoryImages: {
          "Women's Fashion": "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=600&fit=crop",
          "Men's Fashion": "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&h=600&fit=crop",
          "Electronics": "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=600&fit=crop",
          "Accessories": "https://images.unsplash.com/photo-1523359346063-d879354c0ea5?w=800&h=600&fit=crop",
          "Home": "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&h=600&fit=crop",
          "Beauty": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=600&fit=crop",
          "Sports": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
          "Books": "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&h=600&fit=crop",
          "default": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
        },
      },
      youtubeVideo: {
        padding: "5rem 0",
        background: "#FFFFFF",
        badge: {
          text: "🎥 Watch Us",
          background: "rgba(245, 158, 11, 0.1)",
          color: "#F59E0B",
        },
        title: "See Our Story in Action",
        subtitle: "Discover how we're revolutionizing the shopping experience",
        videoUrl: "https://www.youtube.com/embed/zpDza9rd9_4?si=6n-rxhCywrBF_EDn",
        videoAspectRatio: "16/9",
        maxWidth: "900px",
      },
    },
    
    about: {
      story: {
        padding: "5rem 0",
        background: "linear-gradient(to bottom, #FFFFFF 0%, #F8F7FF 100%)",
        layout: "two-column",
        image: {
          url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
          position: "right",
          borderRadius: "20px",
        },
        stats: [
          { value: "10K+", label: "Happy Customers", icon: "😊" },
          { value: "500+", label: "Products", icon: "📦" },
          { value: "50+", label: "Artisan Partners", icon: "🤝" },
          { value: "4.9", label: "Average Rating", icon: "⭐" },
        ],
      },
      mission: {
        padding: "5rem 0",
        background: "#F8F7FF",
        cards: [
          {
            type: "mission",
            icon: "🎯",
            iconBackground: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
          },
          {
            type: "vision",
            icon: "🌟",
            iconBackground: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
          },
        ],
      },
      values: {
        padding: "5rem 0",
        background: "linear-gradient(to bottom, #F8F7FF 0%, #FFFFFF 100%)",
        title: "What We Stand For",
        subtitle: "The principles that guide everything we do",
        items: [
          {
            icon: "🌱",
            title: "Sustainability",
            description: "Every product is chosen for its minimal environmental impact and sustainable production methods.",
            color: "#10B981",
          },
          {
            icon: "🤝",
            title: "Fair Trade",
            description: "We ensure fair wages and ethical working conditions for all our partners and artisans.",
            color: "#7C3AED",
          },
          {
            icon: "✨",
            title: "Quality First",
            description: "We never compromise on quality. Each item is carefully curated and tested for durability.",
            color: "#F59E0B",
          },
          {
            icon: "💜",
            title: "Community",
            description: "Building a community of conscious consumers who care about the impact of their purchases.",
            color: "#EC4899",
          },
        ],
      },
      timeline: {
        padding: "5rem 0",
        background: "linear-gradient(to bottom, #FFFFFF 0%, #F8F7FF 100%)",
        title: "Our Journey",
        subtitle: "Key milestones that shaped our story",
        events: [
          {
            year: "2020",
            title: "The Beginning",
            description: "Founded with a vision to revolutionize online shopping",
            icon: "🚀",
          },
          {
            year: "2021",
            title: "First Milestone",
            description: "Reached 1,000 happy customers and expanded our catalog",
            icon: "🎉",
          },
          {
            year: "2022",
            title: "Going Global",
            description: "Launched international shipping to 50+ countries",
            icon: "🌍",
          },
          {
            year: "2023",
            title: "Sustainability Focus",
            description: "Committed to 100% eco-friendly packaging",
            icon: "🌱",
          },
          {
            year: "2024",
            title: "Community Growth",
            description: "Built a thriving community of 10,000+ customers",
            icon: "💚",
          },
        ],
      },
      cta: {
        padding: "5rem 0",
        background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
        title: "Ready to Experience the Difference?",
        subtitle: "Join thousands of satisfied customers who trust us for quality products",
        buttonText: "Start Shopping",
        buttonLink: "/shop",
      },
    },

    shop: {
      topBanner: {
        padding: "1rem 0",
        background: "linear-gradient(90deg, #7C3AED 0%, #F59E0B 100%)",
        text: "✨ Free Shipping on Orders Over $50 • 30-Day Returns",
        textColor: "#FFFFFF",
        fontSize: "0.875rem",
      },
      breadcrumb: {
        padding: "1.5rem 0",
        fontSize: "0.875rem",
        color: "#64748B",
        separator: "›",
      },
      sidebar: {
        width: "280px",
        background: "#F8F7FF",
        padding: "2rem 1.5rem",
        sticky: true,
        top: "0",
        title: {
          fontSize: "1.25rem",
          color: "#1E1B4B",
          marginBottom: "1.5rem",
          fontWeight: 700,
        },
        searchPlaceholder: "Search products...",
      },
      mainContent: {
        padding: "2rem 0",
        background: "#FFFFFF",
      },
      viewToggle: {
        options: [
          { value: "grid", icon: "⊞", label: "Grid View" },
          { value: "list", icon: "☰", label: "List View" },
        ],
      },
      resultsHeader: {
        background: "#FFFFFF",
        padding: "1.5rem 0",
        borderBottom: "1px solid #E2E8F0",
      },
      filters: {
        position: "side",
        width: "280px",
      },
      products: {
        padding: "0",
        background: "#FFFFFF",
        grid: {
          columns: 3,
          gap: "1.5rem",
        },
        list: {
          gap: "1rem",
          imageWidth: "180px",
        },
        card: {
          ratio: "4/5",
          padding: "1rem",
        },
      },
      sortOptions: [
        { value: "featured", label: "Featured" },
        { value: "price-low", label: "Price: Low to High" },
        { value: "price-high", label: "Price: High to Low" },
        { value: "name", label: "Name (A-Z)" },
        { value: "newest", label: "Newest First" },
        { value: "rating", label: "Top Rated" },
      ],
      emptyState: {
        icon: "🔍",
        title: "No products found",
        description: "Try adjusting your filters or search terms",
        buttonText: "Clear All Filters",
      },
      featuredBanner: {
        padding: "3rem 0",
        background: "linear-gradient(135deg, #F8F7FF 0%, #FFF7ED 100%)",
        title: "✨ Featured Collection",
        subtitle: "Hand-picked items just for you",
        ctaText: "Explore Collection",
        ctaLink: "/shop?filter=featured",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
      },
      trendingCategories: {
        background: "#FFFFFF",
        padding: "0",
        title: {
          fontSize: "1rem",
          color: "#1E1B4B",
          marginBottom: "1rem",
        },
        list: {
          gap: "0.5rem",
          itemPadding: "0.75rem 1rem",
          itemBackground: "#FFFFFF",
          itemBorder: "2px solid #E2E8F0",
          itemRadius: "8px",
          activeBackground: "#7C3AED",
          activeColor: "#FFFFFF",
          activeBorder: "2px solid #7C3AED",
        },
      },
    },

    cart: {
      header: {
        padding: "2rem 0 1rem",
        background: "#FFFFFF",
      },
      itemsList: {
        background: "#FFFFFF",
        padding: "1.5rem",
        borderRadius: "16px",
        gap: "1rem",
      },
      item: {
        padding: "1.5rem",
        background: "#F8F7FF",
        borderRadius: "12px",
        imageSize: "100px",
      },
      summary: {
        position: "bottom",
        background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
        padding: "2rem",
        borderRadius: "16px",
        sticky: false,
      },
      progressBar: {
        height: "8px",
        background: "#E2E8F0",
        filledBackground: "linear-gradient(90deg, #10B981 0%, #34D399 100%)",
        borderRadius: "4px",
      },
      emptyState: {
        icon: "🛒",
        iconSize: "6rem",
        title: "Your Cart is Empty",
        description: "Start adding items and build your perfect order",
      },
    },
    
    categories: {
      header: {
        padding: "2rem 0",
        background: "#FFFFFF",
        title: {
          fontSize: "2.5rem",
          color: "#1E1B4B",
          marginBottom: "0.5rem",
        },
        subtitle: {
          fontSize: "1.125rem",
          color: "#64748B",
        },
      },
      sidebar: {
        width: "260px",
        background: "#F8F7FF",
        padding: "1.5rem",
        sticky: true,
        title: {
          fontSize: "1.125rem",
          marginBottom: "1rem",
        },
      },
      grid: {
        columns: 2,
        gap: "1.5rem",
      },
      card: {
        height: "280px",
        ratio: "16/10",
        overlay: "linear-gradient(to top, rgba(30,27,75,0.85) 0%, rgba(30,27,75,0.3) 100%)",
        hoverOverlay: "linear-gradient(to top, rgba(124,58,237,0.9) 0%, rgba(124,58,237,0.4) 100%)",
      },
      featuredSection: {
        padding: "3rem 0",
        background: "#F8F7FF",
        title: {
          fontSize: "1.5rem",
          marginBottom: "1.5rem",
        },
      },
    },
  },

  components: {
    button: {
      sizes: {
        small: {
          padding: "0.5rem 1.25rem",
          fontSize: "0.875rem",
        },
        medium: {
          padding: "0.75rem 1.75rem",
          fontSize: "1rem",
        },
        large: {
          padding: "1rem 2.5rem",
          fontSize: "1.125rem",
        },
      },
      variants: {
        primary: {
          background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
          color: "#FFFFFF",
          hover: "linear-gradient(135deg, #6D28D9 0%, #4C1D95 100%)",
        },
        secondary: {
          background: "transparent",
          color: "#7C3AED",
          border: "2px solid #7C3AED",
        },
        text: {
          color: "#1E1B4B",
          hover: "#7C3AED",
        },
      },
    },
    card: {
      padding: "1.5rem",
      background: "#FFFFFF",
      shadow: "0 4px 6px rgba(124,58,237,0.07), 0 2px 4px rgba(124,58,237,0.05)",
      hover: {
        transform: "translateY(-8px)",
        shadow: "0 20px 25px rgba(124,58,237,0.15), 0 10px 10px rgba(124,58,237,0.04)",
      },
    },
    input: {
      height: "3rem",
      padding: "0 1rem",
      border: "2px solid #E2E8F0",
      focus: {
        borderColor: "#7C3AED",
        shadow: "0 0 0 3px rgba(124,58,237,0.1)",
      },
    },
    navbar: {
      height: "4.5rem",
      background: "#FFFFFF",
      sticky: true,
      shadow: "0 2px 8px rgba(124,58,237,0.08)",
      padding: "0 1.5rem",
      logo: {
        fontSize: "1.5rem",
        fontWeight: 700,
        color: "#7C3AED",
        icon: "🛍️",
      },
      links: {
        spacing: "2rem",
        color: "#1E1B4B",
        hoverColor: "#7C3AED",
        fontSize: "1rem",
        fontWeight: 500,
      },
      search: {
        enabled: true,
        placeholder: "Search products...",
        background: "#F8F7FF",
        borderColor: "#E2E8F0",
        focusBorderColor: "#7C3AED",
      },
      cart: {
        iconSize: "1.5rem",
        badgeBackground: "#7C3AED",
        badgeColor: "#FFFFFF",
        hoverBackground: "#F8F7FF",
      },
      mobile: {
        breakpoint: "768px",
        menuBackground: "#FFFFFF",
      },
    },
    footer: {
      background: "#1E1B4B",
      padding: "5rem 1.5rem 3rem",
      grid: {
        columns: 4,
        gap: "2.5rem",
      },
    },
    topbar: {
      height: "2.5rem",
      background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
      color: "#FFFFFF",
      fontSize: "0.875rem",
      padding: "0 1.5rem",
    },
  },

  content: {
    topbar: {
      message: "🎉 Free Shipping on Orders Over $50 | Shop Now",
      link: "/shop",
    },
    home: {
      heroTitle: "Discover Your Perfect Style",
      heroDescription: "Curated collections for the modern lifestyle. Premium quality, exceptional value, delivered to your door.",
      brandStoryTitle: "Where Quality Meets Passion",
      brandStoryText: "We believe shopping should be an experience, not a chore. Every product is handpicked by our team of experts who travel the world to bring you the finest selection.",
    },
    about: {
      heroTitle: "Our Story, Your Journey",
      heroSubtitle: "Building the future of conscious commerce",
      storyTitle: "How It All Began",
      storyParagraph1: "Founded in 2020, we started with a simple mission: make online shopping delightful, transparent, and trustworthy.",
      storyParagraph2: "Our passionate team scours the globe to find products that combine quality, sustainability, and value.",
      storyParagraph3: "Today, we're proud to serve customers in over 120 countries, delivering smiles with every order.",
      missionTitle: "Our Mission",
      missionText: "To create the most customer-centric e-commerce platform where shopping is effortless, products are exceptional, and every interaction builds trust.",
      visionTitle: "Our Vision",
      visionText: "To be the go-to destination for conscious consumers who value quality, sustainability, and seamless shopping experiences.",
    },
    shop: {
      heroTitle: "Explore Our Collection",
      heroSubtitle: "Find exactly what you're looking for from our curated selection",
      featuredTitle: "Featured Collections",
      featuredSubtitle: "Handpicked favorites just for you",
    },
    categories: {
      pageTitle: "Browse by Category",
      pageDescription: "Explore our organized collections and find exactly what you need",
      ctaTitle: "Need Help Finding Something?",
      ctaDescription: "Check out our complete product catalog or reach out to our team",
    },
    cart: {
      emptyTitle: "Your Cart is Waiting",
      emptyDescription: "Start adding items and build your perfect order",
    },
  },
  navbar: {
    height: "4.5rem",
    background: "#FFFFFF",
    sticky: true,
    shadow: "0 2px 8px rgba(124,58,237,0.08)",
    padding: "0 1.5rem",
    logo: {
      fontSize: "1.5rem",
      fontWeight: 700,
      color: "#7C3AED",
      icon: "🛍️",
    },
    links: {
      spacing: "2rem",
      color: "#1E1B4B",
      hoverColor: "#7C3AED",
      fontSize: "1rem",
      fontWeight: 500,
    },
    search: {
      enabled: true,
      placeholder: "Search products...",
      background: "#F8F7FF",
      borderColor: "#E2E8F0",
      focusBorderColor: "#7C3AED",
    },
    cart: {
      iconSize: "1.5rem",
      badgeBackground: "#7C3AED",
      badgeColor: "#FFFFFF",
      hoverBackground: "#F8F7FF",
    },
    mobile: {
      breakpoint: "768px",
      menuBackground: "#FFFFFF",
    },
  },
};