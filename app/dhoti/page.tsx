import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function DhotiPage() {
  const cat = getCategoryBySlug('dhoti')!;
  const items = getProductsByCategory('dhoti');
  return (
    <CategoryListing
      title={cat.name}
      items={items}
    />
  );
}
