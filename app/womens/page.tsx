import CategoryListing from '@/components/CategoryListing';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/products';

export default function WomensPage() {
  const cat = getCategoryBySlug('womens')!;
  const items = getProductsByCategory('womens');
  return (
    <CategoryListing
      eyebrow={cat.eyebrow}
      title={cat.name}
      description={cat.description}
      items={items}
    />
  );
}
