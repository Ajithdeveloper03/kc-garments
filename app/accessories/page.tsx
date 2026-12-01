import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function AccessoriesPage() {
  const cat = getCategoryBySlug('accessories')!;
  const items = getProductsByCategory('accessories');
  return (
    <CategoryListing
      eyebrow={cat.eyebrow}
      title={cat.name}
      description={cat.description}
      items={items}
    />
  );
}
