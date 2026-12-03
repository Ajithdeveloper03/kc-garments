import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function MensPage() {
  const cat = getCategoryBySlug('mens')!;
  const items = getProductsByCategory('mens');
  return (
    <CategoryListing
      title={cat.name}
      items={items}
    />
  );
}
