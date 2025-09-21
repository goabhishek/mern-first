import React from 'react';
import Image from '../../assets/image.jpg'; // Adjust the path as necessary

export default function card(props) {
  console.log(props);

  return (
    <div
      style={{
        border: '1px solid #eee',
        borderRadius: '8px',
        padding: '16px',
        width: '85%',
        height: '85%',
        margin: '10px',
        // display: 'flex',
        boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
      }}
    >
      <div className='product-image'>
        <img
          src={Image}
          alt={props.product.name}
          style={{ width: '80%', height: '80%', objectFit: 'cover', borderRadius: '6px' }}
        />
      </div>
      <div className='product-name-price '>
        <h3 style={{ margin: '12px 0 6px', fontSize: '14ppx' }}>{props.product.name}</h3>
        <h3 style={{ color: '#2d8f2d', fontWeight: 'bold', fontSize: '14px' }}>${props.product.price}</h3>
      </div>
    </div>
  );
}
