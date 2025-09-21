import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/home';
import Register from './components/page/register';

export default function routes() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register' element={<Register />} />
        {/* <Route path='/products' element={<Products />} /> */}
      </Routes>
    </div>
  );
}
