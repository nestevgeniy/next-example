import Image from 'next/image';

interface ProductCardProps {
  title: string;
  image: string;
  price: number;
}

export default function ProductCard({ title, image, price }: ProductCardProps) {
  return (
    <div className="border border-gray-200 rounded-lg shadow-md p-4 flex flex-col items-center w-64 bg-white">
      <div className="mb-4">
        <Image
          className="object-contain rounded-md"
          src={image}
          alt={title}
          width={180}
          height={180}
        />
      </div>
      <h2 className="text-lg font-semibold text-center mb-2">{title}</h2>
      <p className="text-blue-600 font-bold text-xl mb-2">${price.toFixed(2)}</p>
    </div>
  );
}
