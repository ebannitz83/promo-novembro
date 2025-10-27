import React from 'react';
import { CartItem } from '../types';
import { BRINDE_OPTIONS } from '../constants';
// FIX: Import ShoppingCartIcon to resolve the 'Cannot find name' error.
import { PlusIcon, MinusIcon, TrashIcon, GiftIcon, ShoppingCartIcon } from './icons';

interface ShoppingCartProps {
  cart: CartItem[];
  brindeChoices: string[];
  total: number;
  onQuantityChange: (productId: string, newQuantity: number) => void;
  onBrindeChange: (index: number, choice: string) => void;
  onFinalize: () => void;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const ShoppingCart: React.FC<ShoppingCartProps> = ({ cart, brindeChoices, total, onQuantityChange, onBrindeChange, onFinalize }) => {
  const numBrindes = Math.floor(total / 2000);

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 border border-slate-200 h-full flex flex-col">
      <h2 className="text-2xl font-bold text-slate-800 border-b pb-4 mb-4">Cotação</h2>
      
      {cart.length === 0 ? (
        <div className="flex-grow flex flex-col items-center justify-center text-slate-500">
            <ShoppingCartIcon className="w-16 h-16 mb-4"/>
            <p className="text-center">Seu carrinho está vazio.</p>
            <p className="text-center text-sm">Adicione produtos para começar.</p>
        </div>
      ) : (
        <div className="flex-grow overflow-y-auto pr-2 -mr-2">
            {/* Cart Items */}
            <div className="space-y-4">
            {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center">
                <div className="flex-grow">
                    <p className="font-semibold text-slate-700">{item.modelo}</p>
                    <p className="text-sm text-slate-500">{formatCurrency(item.preco)}</p>
                </div>
                <div className="flex items-center space-x-2">
                    <button onClick={() => onQuantityChange(item.id, item.quantity - 1)} className="p-1 rounded-full hover:bg-slate-200 text-slate-600 transition-colors">
                        {item.quantity === 1 ? <TrashIcon className="w-4 h-4 text-red-500" /> : <MinusIcon className="w-4 h-4" />}
                    </button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <button onClick={() => onQuantityChange(item.id, item.quantity + 1)} className="p-1 rounded-full hover:bg-slate-200 text-slate-600 transition-colors">
                        <PlusIcon className="w-4 h-4" />
                    </button>
                </div>
                <div className="w-24 text-right font-semibold">
                    {formatCurrency(item.preco * item.quantity)}
                </div>
                </div>
            ))}
            </div>

            {/* Brindes Section */}
            {numBrindes > 0 && (
            <div className="mt-8 pt-4 border-t border-dashed">
                <h3 className="text-lg font-bold text-slate-800 flex items-center">
                    <GiftIcon className="w-6 h-6 mr-2 text-amber-500" />
                    Escolha seu(s) Brinde(s)!
                </h3>
                <p className="text-sm text-slate-600 mb-4">Você tem direito a {numBrindes} brinde(s).</p>
                <div className="space-y-4">
                {Array.from({ length: numBrindes }).map((_, index) => (
                    <div key={index} className="bg-slate-50 p-3 rounded-md border">
                    <p className="font-semibold mb-2 text-indigo-600">Brinde {index + 1}:</p>
                    <div className="space-y-1">
                        {BRINDE_OPTIONS.map(option => (
                        <label key={option} className="flex items-center space-x-2 text-sm cursor-pointer">
                            <input
                            type="radio"
                            name={`brinde-${index}`}
                            value={option}
                            checked={brindeChoices[index] === option}
                            onChange={() => onBrindeChange(index, option)}
                            className="text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className="text-indigo-600">{option}</span>
                        </label>
                        ))}
                    </div>
                    </div>
                ))}
                </div>
            </div>
            )}
        </div>
      )}

        {/* Footer */}
        {cart.length > 0 && (
            <div className="mt-auto pt-6 border-t">
            <div className="flex justify-between items-center text-xl font-bold">
                <span>Total Geral:</span>
                <span>{formatCurrency(total)}</span>
            </div>
            <button
                onClick={onFinalize}
                className="w-full mt-4 bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <span>Finalizar Cotação via WhatsApp</span>
            </button>
            </div>
        )}
    </div>
  );
};

export default ShoppingCart;
