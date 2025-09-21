import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
// const stripePromise = loadStripe(
//   'pk_test_51Rwhy47uMLbK7oOwQpwQTkVXEYbozVRYNGtZZ7IS8fOBOGEePVvowNLhHj1X2XwBEt6z9JDimaDvs9DNhotLuVU400tN2O60oP'
// );

const index = () => {
  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleClick = async () => {
    // window.open('https://buy.stripe.com/test_00wfZbaIld08aqT09waVa00');

    const res = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
    if (!res) {
      alert('Razorpay SDK failed to load.');
      return;
    }

    const data = {
      amount: 500,
      currency: 'INR',
      id: '123',
    };

    const options = {
      key: 'YOUR_KEY_ID', // Enter the Key ID generated from the Dashboard
      amount: data.amount,
      currency: data.currency,
      name: 'My Shop',
      description: 'Test Transaction',
      order_id: data.id,
      handler: function (response) {
        alert('Payment successful! Payment ID: ' + response.razorpay_payment_id);
      },
      prefill: {
        name: 'Your Name',
        email: 'email@example.com',
        contact: '9999999999',
      },
      theme: {
        color: '#3399cc',
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <div>
      <div>Click below for payment</div>
      <div>
        <button onClick={handleClick}>Pay now</button>
      </div>
    </div>
  );
};

export default index;
