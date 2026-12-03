import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function WomensPage() {
  const cat = getCategoryBySlug('womens')!;
  const items = getProductsByCategory('womens');
  return (
    <CategoryListing
      title={cat.name}
      items={items}
    />
  );
}
