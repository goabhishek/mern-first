import React, { useState } from 'react';
import './Register.css';
import { useNavigate } from 'react-router-dom';
import { apiCall } from '../../api/api';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNo: '',
    address: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onBack = () => {
    navigate('/');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    console.log('User Registered:', formData);
    try {
      const result = await apiCall('POST', '/users/register', formData);
      alert('login Successful 🎉');
      console.log(result);
    } catch (error) {
      alert('Something went wrong!');
      console.log(error);
    }
    // alert('Registration Successful 🎉');
  };

  return (
    <div className='register-container'>
      <h2 className='register-title'>📝 Register</h2>
      <form className='register-form' onSubmit={handleSubmit}>
        <input type='text' name='name' placeholder='Full Name' value={formData.name} onChange={handleChange} required />
        <input
          type='email'
          name='email'
          placeholder='Email Address'
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type='password'
          name='password'
          placeholder='Password'
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          type='password'
          name='confirmPassword'
          placeholder='Confirm Password'
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />
        <input
          type='tel'
          name='phoneNo'
          placeholder='phoneNo Number'
          value={formData.phoneNo}
          onChange={handleChange}
          required
        />
        <textarea name='address' placeholder='Address' value={formData.address} onChange={handleChange} required />
        <button type='submit' className='btn register-btn'>
          Register
        </button>
        <button type='button' className='btn cancle-btn' onClick={onBack}>
          Back
        </button>
      </form>
    </div>
  );
};

export default Register;
