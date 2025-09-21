import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Product from './page/product';
import './home.css';
import { apiCall } from '../api/api';

const HomePage = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true'); // ✅ Check if user is logged in
  const [isloginPopupOpen, setIsLoginPopupOpen] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleLoginSubmit = async (e) => {
    e.preventDefault(); // ✅ Prevents page refresh

    try {
      const result = await apiCall('POST', '/users/login', formData);
      alert('Login Successful 🎉'); // ✅ Correct message
      console.log('result ==>', result);
      //   localStorage.setItem('user', JSON.stringify(result.user)); // Save user data to localStorage
      localStorage.setItem('token', result.token); // Save token to localStorage
      localStorage.setItem('isLoggedIn', true); // Save login state
      localStorage.setItem('userData', JSON.stringify(result.userData)); // Save popup state
      setIsLoggedIn(true); // Update state to reflect login status
      // ✅ Redirect to home page after successful login
      navigate('/');
      // ✅ Close popup after login success
      setIsLoginPopupOpen(false);

      // (Optional) set user as logged in
      // setIsLoggedIn(true);
    } catch (error) {
      alert('Something went wrong! Please check your credentials.');
      console.error(error);
    }
  };

  const handleChange = (e) => {
    console.log('formdata:', formData);

    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    // alert('Register button clicked!');
    navigate('/register');
    // setIsLoggedIn(true);
  };

  const logOut = () => {
    // alert('Register button clicked!');
    localStorage.setItem('token', ''); // Save token to localStorage
    localStorage.setItem('isLoggedIn', false); // Save login state
    localStorage.setItem('userData', '');
    setIsLoggedIn(false);
    // navigate('/');
    // setIsLoggedIn(true);
  };

  return (
    <div className='container'>
      <div className='flex1'>
        <h1 className='title'>🛍 My Store</h1>

        {!isLoggedIn ? (
          <div className='button-group'>
            <button className='btn register'>Cart</button>
            <button className='btn login' onClick={() => setIsLoginPopupOpen(true)}>
              Login
            </button>
            <button className='btn register' onClick={() => handleRegister()}>
              Register
            </button>
          </div>
        ) : (
          <div className='button-group'>
            <button className='btn register'>Cart</button>
            <button className='btn login'>MyAccount</button>
            <button className='btn login' onClick={() => logOut()}>
              LogOut
            </button>
          </div>
        )}
      </div>

      <Product />

      {/* Login Modal */}
      {isloginPopupOpen && (
        <div className='modal-overlay'>
          <div className='modal'>
            <h2>Login</h2>
            <form onSubmit={handleLoginSubmit}>
              <input
                type='email'
                name='email'
                placeholder='Enter your email'
                value={formData.email}
                onChange={handleChange}
                required
                className='input-field'
              />
              <input
                type='password'
                name='password'
                placeholder='Enter your password'
                value={formData.password}
                onChange={handleChange}
                required
                className='input-field'
              />
              <button type='submit' className='btn login'>
                Login
              </button>
              <button className='btn close' onClick={() => setIsLoginPopupOpen(false)}>
                Close
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
