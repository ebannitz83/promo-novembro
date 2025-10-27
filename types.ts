
export interface Product {
  id: string;
  marca: string;
  modelo: string;
  descricao: string;
  preco: number;
}

export interface CartItem extends Product {
  quantity: number;
}
