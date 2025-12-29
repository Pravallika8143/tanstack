import { useSuspenseQuery } from '@tanstack/react-query';
import { productsQueryOptions } from '.';

function Products() {
  const { data: products } = useSuspenseQuery(productsQueryOptions);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Products</h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <li className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
            <img src={product.thumbnail} alt={product.title}
              className="w-full h-40 object-cover rounded-lg mb-3"
            />
            <h2 className="font-semibold text-lg mb-1 text-center text-2xl">{product.title}</h2>
            <p className="text-gray-600 mb-1 font-bold text-center text-1xl"> ₹ {product.price}</p>
            <p className="text-yellow-500 font-medium text-center">⭐ {product.rating}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;



