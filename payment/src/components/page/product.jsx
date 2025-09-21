import React from 'react';
import Card from '../atoms/card';
import './product.css';

export default function product() {
  const products = [
    {
      id: 1,
      name: 'Product A',
      price: 100,
      image: 'https://via.placeholder.com/220x140?text=Product+A',
    },
    {
      id: 2,
      name: 'Product B',
      price: 120,
      image: 'https://via.placeholder.com/220x140?text=Product+B',
    },
    {
      id: 3,
      name: 'Product C',
      price: 150,
      image: 'https://via.placeholder.com/220x140?text=Product+C',
    },
    {
      id: 4,
      name: 'Product D',
      price: 180,
      image: 'https://via.placeholder.com/220x140?text=Product+D',
    },
    {
      id: 5,
      name: 'Product E',
      price: 200,
      image: 'https://via.placeholder.com/220x140?text=Product+E',
    },
    {
      id: 6,
      name: 'Product F',
      price: 220,
      image: 'https://via.placeholder.com/220x140?text=Product+F',
    },
    {
      id: 7,
      name: 'Product G',
      price: 250,
      image: 'https://via.placeholder.com/220x140?text=Product+G',
    },
    {
      id: 8,
      name: 'Product H',
      price: 270,
      image: 'https://via.placeholder.com/220x140?text=Product+H',
    },
    {
      id: 9,
      name: 'Product I',
      price: 300,
      image: 'https://via.placeholder.com/220x140?text=Product+I',
    },
    {
      id: 10,
      name: 'Product J',
      price: 320,
      image: 'https://via.placeholder.com/220x140?text=Product+J',
    },
  ];
  return (
    <div>
      {' '}
      <h2 className='subtitle'>Products</h2>
      <ul className='product-list'>
        {products.map((product) => (
          <li key={product.id} className='product-item'>
            <Card product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
}
