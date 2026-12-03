import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function ComboPage() {
  const cat = getCategoryBySlug('combo')!;
  const items = getProductsByCategory('combo');
  return (
    <CategoryListing
      title={cat.name}
      items={items}
    />
  );
}
