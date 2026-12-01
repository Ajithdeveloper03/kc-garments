import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function MensPage() {
  const cat = getCategoryBySlug('mens')!;
  const items = getProductsByCategory('mens');
  return (
    <CategoryListing
      eyebrow={cat.eyebrow}
      title={cat.name}
      description={cat.description}
      items={items}
    />
  );
}
