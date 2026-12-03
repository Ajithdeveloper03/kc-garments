import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function ThunduPage() {
  const cat = getCategoryBySlug('thundu')!;
  const items = getProductsByCategory('thundu');
  return (
    <CategoryListing
      title={cat.name}
      items={items}
    />
  );
}
