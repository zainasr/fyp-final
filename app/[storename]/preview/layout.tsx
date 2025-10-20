import { Metadata } from 'next';
import PreviewPageLayout from './page-layout';

interface StoreData {
  id: number;
  store_name: string;
  display_name: string;
  description: string;
  is_active: boolean;
  theme_data: string;
}

async function getStoreData(storeName: string): Promise<StoreData | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/stores/by-name/${storeName}`, {
      cache: 'no-store' // Ensure fresh data for SEO
    });
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    return data.store;
  } catch (error) {
    console.error('Error fetching store data:', error);
    return null;
  }
}

export async function generateMetadata(
  { params }: { params: Promise<{ storename: string }> }
): Promise<Metadata> {
  const { storename } = await params;
  const storeData = await getStoreData(storename);
  
  if (!storeData) {
    return {
      title: `${storename} - Preview`,
      description: `Preview of ${storename} store`
    };
  }
  
  return {
    title: `${storeData.display_name} - Preview`,
    description: storeData.description || `Preview of ${storeData.display_name} store`,
    openGraph: {
      title: `${storeData.display_name} - Preview`,
      description: storeData.description || `Preview of ${storeData.display_name} store`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${storeData.display_name} - Preview`,
      description: storeData.description || `Preview of ${storeData.display_name} store`,
    }
  };
}

export default function PreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PreviewPageLayout>
      {children}
    </PreviewPageLayout>
  );
}