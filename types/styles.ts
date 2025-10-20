// Style configuration interfaces for all components

export interface NavbarStyles {
  backgroundColor: string;
  padding: string;
  fontFamily: string;
  color: string;
  boxShadow: string;
}

export interface ButtonStyles {
  backgroundColor: string;
  color: string;
  padding: string;
  borderRadius: string;
  border: string;
  fontSize: string;
  fontWeight: string;
  cursor: string;
  transition: string;
}

export interface CardStyles {
  backgroundColor: string;
  borderRadius: string;
  boxShadow: string;
  padding: string;
  margin: string;
  border: string;
}

export interface HeroStyles {
  backgroundColor: string;
  backgroundImage: string;
  minHeight: string;
  padding: string;
  textAlign: "left" | "center" | "right";
  color: string;
}

export interface ProductGridStyles {
  display: string;
  gridTemplateColumns: string;
  gap: string;
  padding: string;
  margin: string;
}

export interface FooterStyles {
  backgroundColor: string;
  color: string;
  padding: string;
  textAlign: "left" | "center" | "right";
  borderTop: string;
}

export interface ContainerStyles {
  maxWidth: string;
  margin: string;
  padding: string;
}

export interface TypographyStyles {
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
  color: string;
  margin: string;
}

export interface FormStyles {
  backgroundColor: string;
  padding: string;
  borderRadius: string;
  boxShadow: string;
  border: string;
}

export interface InputStyles {
  padding: string;
  border: string;
  borderRadius: string;
  fontSize: string;
  fontFamily: string;
  backgroundColor: string;
  color: string;
  outline: string;
}

// Brand configuration interface
export interface BrandConfig {
  logoText: string;
  tagline: string;
}

export interface SizingConfig {
  heights: {
    navbar: string;
    hero: string;
    footer: string;
    button: {
      small: string;
      medium: string;
      large: string;
    };
  };
  textSizes: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    "2xl": string;
    "3xl": string;
    "4xl": string;
    "5xl": string;
    "6xl": string;
    heroTitle: string;
    heroSubtitle: string;
    sectionTitle: string;
    navbarLogo: string;
    navbarIcon: string;
    navbarLink: string;
    cardTitle: string;
    cardPrice: string;
    buttonText: string;
    footerTitle: string;
  };
  fontWeights: {
    light: string;
    normal: string;
    medium: string;
    semibold: string;
    bold: string;
    extrabold: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    "2xl": string;
    "3xl": string;
    containerPadding: string;
  };
}

// Content configuration interfaces
export interface HomeContent {
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  featuredProductsTitle: string;
  featuredProductsSubtitle: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  statsDelivered: string;
  statsDeliveredLabel: string;
  statsCustomers: string;
  statsCustomersLabel: string;
  statsRating: string;
  statsRatingLabel: string;
  statsProducts: string;
  statsProductsLabel: string;
  statsCountries: string;
  statsCountriesLabel: string;
  featuredTitle: string;
  featuredSubtitle: string;
}

export interface TeamMember {
  name: string;
  role: string;
  description: string;
  imageUrl: string;
}

export interface AboutContent {
  title: string;
  subtitle: string;
  description: string;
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
  valuesTitle: string;
  valuesText: string;
  teamTitle: string;
  teamSubtitle: string;
  teamMembers: TeamMember[];
}

export interface FooterContent {
  companyDescription: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  quickLinksTitle: string;
  customerServiceTitle: string;
  newsletterTitle: string;
  newsletterDescription: string;
  followUsTitle: string;
  copyrightText: string;
  paymentMethodsText: string;
}

export interface ContentConfig {
  home: HomeContent;
  about: AboutContent;
  footer: FooterContent;
}

// Page section styles
export interface PageSectionStyles {
  backgroundColor: string;
  padding: string;
  background?: string;
}

export interface FeatureStyles {
  iconBackgroundColor: string;
  iconColor: string;
  titleColor: string;
  descriptionColor: string;
}

export interface CategoryCardStyles {
  backgroundColor: string;
  borderRadius: string;
  padding: string;
  boxShadow: string;
  border: string;
  titleColor: string;
  descriptionColor: string;
}

// Main theme configuration interface
export interface ThemeConfig {
  brand: BrandConfig;
  sizing: SizingConfig;
  content: ContentConfig;
  navbar: NavbarStyles;
  button: ButtonStyles;
  card: CardStyles;
  hero: HeroStyles;
  productGrid: ProductGridStyles;
  footer: FooterStyles;
  container: ContainerStyles;
  typography: TypographyStyles;
  form: FormStyles;
  input: InputStyles;
  pageSection: PageSectionStyles;
  categoryCard: CategoryCardStyles;
  feature: FeatureStyles;
}

// Product interface
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string; // Keep for backward compatibility with existing data
  category_id?: number; // New field for database relations
  category_name?: string; // For display purposes when joined with categories
  inStock: boolean;
}

// Cart item interface
export interface CartItem {
  product: Product;
  quantity: number;
}

// Cart context interface
export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}
