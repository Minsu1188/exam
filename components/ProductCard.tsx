import Link from 'next/link';

export default function ProductCard({ product }: { product: any }) {
  return (
    <div className="border p-4 rounded-xl shadow-sm hover:shadow-md transition bg-white flex flex-col justify-between">
      <div>
        <img src={product.image} alt={product.title} className="h-40 mx-auto object-contain" />
        <h3 className="mt-3 font-semibold text-sm line-clamp-2 text-gray-800">{product.title}</h3>
      </div>
      <div className="mt-4">
        <p className="text-lg font-bold text-blue-600">${product.price}</p>
        <Link href={`/product/${product.id}`} className="text-sm text-gray-500 hover:text-blue-500 underline">
          Show
        </Link>
      </div>
    </div>
  );
}