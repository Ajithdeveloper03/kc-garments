import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function DhotiPage() {
  const cat = getCategoryBySlug('dhoti')!;
  const items = getProductsByCategory('dhoti');
  return (
    <CategoryListing
      eyebrow={cat.eyebrow}
      title={cat.name}
      description={cat.description}
      items={items}
    />
  );
}
