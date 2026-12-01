import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function ComboPage() {
  const cat = getCategoryBySlug('combo')!;
  const items = getProductsByCategory('combo');
  return (
    <CategoryListing
      eyebrow={cat.eyebrow}
      title={cat.name}
      description={cat.description}
      items={items}
    />
  );
}
