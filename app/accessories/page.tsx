import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function AccessoriesPage() {
  const cat = getCategoryBySlug('accessories')!;
  const items = getProductsByCategory('accessories');
  return (
    <CategoryListing
      title={cat.name}
      items={items}
    />
  );
}
