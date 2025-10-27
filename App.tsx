
import React, { useState, useMemo, useEffect } from 'react';
import { Product, CartItem } from './types';
import { PRODUCTS, BRINDE_OPTIONS, WHATSAPP_NUMBER } from './constants';
import ProductCard from './components/ProductCard';
import ShoppingCart from './components/ShoppingCart';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [brindeChoices, setBrindeChoices] = useState<string[]>([]);

  const total = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.preco * item.quantity, 0);
  }, [cart]);

  const numBrindes = useMemo(() => Math.floor(total / 2000), [total]);

  useEffect(() => {
    setBrindeChoices(currentChoices => {
        const newChoices = Array(numBrindes);
        for (let i = 0; i < numBrindes; i++) {
            newChoices[i] = currentChoices[i] || BRINDE_OPTIONS[0];
        }
        return newChoices;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numBrindes]);

  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCart(prevCart => prevCart.filter(item => item.id !== productId));
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const handleBrindeChange = (index: number, choice: string) => {
    setBrindeChoices(prev => {
        const newChoices = [...prev];
        newChoices[index] = choice;
        return newChoices;
    });
  };

  const handleFinalizeQuote = () => {
    const header = "Olá Rhaina, gostaria de solicitar uma cotação para as Ofertas de Novembro da RedeSEC:\n\n";

    const productsSection = cart.length > 0
        ? "PRODUTOS:\n" + cart.map(item =>
            `- ${item.quantity}x ${item.modelo} - ${formatCurrency(item.preco * item.quantity)}`
        ).join('\n') + "\n\n"
        : "";

    const brindesSection = brindeChoices.length > 0 && brindeChoices.every(c => c)
        ? "BRINDES ESCOLHIDOS:\n" + brindeChoices.map((choice, index) =>
            `- Brinde ${index + 1}: (${choice})`
        ).join('\n') + "\n\n"
        : "";

    const totalSection = `TOTAL GERAL: ${formatCurrency(total)}\n\n`;
    const footer = "(Aguardo contato para fechar o pedido.)";

    const message = header + productsSection + brindesSection + totalSection + footer;
    const encodedMessage = encodeURIComponent(message);
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };


  return (
    <div className="min-h-screen font-sans">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Rede<span className="text-indigo-600">SEC</span> - Ofertas de Novembro</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:space-x-8">
          
          {/* Products Column */}
          <div className="w-full md:w-2/3 lg:w-[70%]">
             <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {PRODUCTS.map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                ))}
             </div>
          </div>

          {/* Cart Column */}
          <div className="w-full md:w-1/3 lg:w-[30%] mt-8 md:mt-0">
             <div className="sticky top-24">
                <ShoppingCart
                    cart={cart}
                    brindeChoices={brindeChoices}
                    total={total}
                    onQuantityChange={handleQuantityChange}
                    onBrindeChange={handleBrindeChange}
                    onFinalize={handleFinalizeQuote}
                />
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
