import ProductCard from '@/app/components/ProductCard';
import { URL_API } from '@/constants';
import { type Product } from '../shop.data';

export default async function SSR() {
    const response = await fetch(URL_API, { cache: 'no-store' });
    const products = await response.json() as Product[];

    return <div className='flex flex-wrap gap-4 justify-center'>
        {products.map((product: Product) => <ProductCard key={product.id} {...product} />)}
    </div>;
}
