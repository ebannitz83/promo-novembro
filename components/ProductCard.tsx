
import React from 'react';
import { Product } from '../types';
import { ShoppingCartIcon } from './icons';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

// Utility to format currency
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col overflow-hidden border border-slate-200">
      <div className="p-6 flex-grow flex flex-col">
        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">{product.marca}</span>
        <h3 className="text-lg font-bold text-slate-800 mt-1">{product.modelo}</h3>
        <p className="text-sm text-slate-600 mt-2 flex-grow">{product.descricao}</p>
        <div className="mt-4">
          <p className="text-2xl font-extrabold text-slate-900">{formatCurrency(product.preco)}</p>
        </div>
      </div>
      <div className="p-4 bg-slate-50">
        <button
          onClick={() => onAddToCart(product)}
          className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-300 flex items-center justify-center space-x-2"
        >
          <ShoppingCartIcon className="w-5 h-5" />
          <span>Adicionar</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
