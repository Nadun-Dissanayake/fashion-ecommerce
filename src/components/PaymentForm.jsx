import React, { useState } from 'react';
import Cards from 'react-credit-cards-2';
import 'react-credit-cards-2/dist/es/styles-compiled.css';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { CreditCard, Smartphone, Shield } from 'lucide-react';

const PaymentForm = ({ totalAmount, onPaymentSuccess, onPaymentError }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvc: '',
    focus: ''
  });
  const [processing, setProcessing] = useState(false);
  const [cardErrors, setCardErrors] = useState({});

  // Validate card number
  const validateCardNumber = (number) => {
    const regex = /^[0-9]{16}$/;
    return regex.test(number.replace(/\s/g, ''));
  };

  // Validate expiry date
  const validateExpiry = (expiry) => {
    const regex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
    if (!regex.test(expiry)) return false;
    
    const [month, year] = expiry.split('/');
    const expiryDate = new Date(2000 + parseInt(year), parseInt(month), 0);
    const today = new Date();
    return expiryDate > today;
  };

  // Validate CVC
  const validateCVC = (cvc) => {
    return /^[0-9]{3,4}$/.test(cvc);
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    
    // Format card number with spaces
    if (name === 'number') {
      const formatted = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      setCardData(prev => ({ ...prev, [name]: formatted, focus: name }));
    } else {
      setCardData(prev => ({ ...prev, [name]: value, focus: name }));
    }
    
    // Clear error for this field
    if (cardErrors[name]) {
      setCardErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCardFocus = (e) => {
    setCardData(prev => ({ ...prev, focus: e.target.name }));
  };

  const validateCardForm = () => {
    const errors = {};
    
    if (!validateCardNumber(cardData.number)) {
      errors.number = 'Please enter a valid 16-digit card number';
    }
    if (!cardData.name.trim()) {
      errors.name = 'Name on card is required';
    }
    if (!validateExpiry(cardData.expiry)) {
      errors.expiry = 'Please enter a valid expiry date (MM/YY)';
    }
    if (!validateCVC(cardData.cvc)) {
      errors.cvc = 'Please enter a valid CVC code';
    }
    
    setCardErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const processCardPayment = async () => {
    if (!validateCardForm()) return;
    
    setProcessing(true);
    
    // Simulate card payment processing
    setTimeout(() => {
      // In production, send to your backend for actual payment processing
      const paymentId = 'CARD_' + Date.now();
      onPaymentSuccess({
        method: 'card',
        transactionId: paymentId,
        cardLast4: cardData.number.slice(-4)
      });
      setProcessing(false);
    }, 2000);
  };

  const handlePayPalSuccess = (details, data) => {
    console.log('PayPal payment completed', details, data);
    onPaymentSuccess({
      method: 'paypal',
      transactionId: details.id,
      payerEmail: details.payer.email_address
    });
  };

  const handlePayPalError = (err) => {
    console.error('PayPal error:', err);
    onPaymentError('PayPal payment failed. Please try again.');
  };

  const paypalOptions = {
    "client-id": "YOUR_PAYPAL_CLIENT_ID", // Replace with your actual PayPal Client ID
    currency: "USD",
    intent: "capture",
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4">Payment Method</h3>
      
      {/* Payment Method Selection */}
      <div className="space-y-3 mb-6">
        <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
          <input
            type="radio"
            name="paymentMethod"
            value="card"
            checked={paymentMethod === 'card'}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="mr-3"
          />
          <CreditCard className="w-5 h-5 mr-2 text-pink-600" />
          <span className="flex-1">Credit / Debit Card</span>
          <div className="flex gap-2">
            <img src="https://raw.githubusercontent.com/muhammederdem/credit-card-form/master/src/assets/images/visa.png" alt="Visa" className="h-6" />
            <img src="https://raw.githubusercontent.com/muhammederdem/credit-card-form/master/src/assets/images/mastercard.png" alt="Mastercard" className="h-6" />
          </div>
        </label>
        
        <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
          <input
            type="radio"
            name="paymentMethod"
            value="paypal"
            checked={paymentMethod === 'paypal'}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="mr-3"
          />
          <Smartphone className="w-5 h-5 mr-2 text-blue-600" />
          <span>PayPal</span>
          <img src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_mark_37x23.jpg" alt="PayPal" className="ml-auto h-6" />
        </label>
      </div>
      
      {/* Card Payment Form */}
      {paymentMethod === 'card' && (
        <div className="space-y-4">
          <div className="mb-4">
            <Cards
              number={cardData.number}
              name={cardData.name}
              expiry={cardData.expiry}
              cvc={cardData.cvc}
              focused={cardData.focus}
              callback={(type, isValid) => console.log(type, isValid)}
            />
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-semibold mb-1">Card Number</label>
              <input
                type="text"
                name="number"
                value={cardData.number}
                onChange={handleCardInputChange}
                onFocus={handleCardFocus}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                  cardErrors.number ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {cardErrors.number && (
                <p className="text-red-500 text-xs mt-1">{cardErrors.number}</p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Cardholder Name</label>
              <input
                type="text"
                name="name"
                value={cardData.name}
                onChange={handleCardInputChange}
                onFocus={handleCardFocus}
                placeholder="JOHN DOE"
                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                  cardErrors.name ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {cardErrors.name && (
                <p className="text-red-500 text-xs mt-1">{cardErrors.name}</p>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold mb-1">Expiry Date</label>
                <input
                  type="text"
                  name="expiry"
                  value={cardData.expiry}
                  onChange={handleCardInputChange}
                  onFocus={handleCardFocus}
                  placeholder="MM/YY"
                  maxLength="5"
                  className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                    cardErrors.expiry ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {cardErrors.expiry && (
                  <p className="text-red-500 text-xs mt-1">{cardErrors.expiry}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-1">CVC/CVV</label>
                <input
                  type="text"
                  name="cvc"
                  value={cardData.cvc}
                  onChange={handleCardInputChange}
                  onFocus={handleCardFocus}
                  placeholder="123"
                  maxLength="4"
                  className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                    cardErrors.cvc ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {cardErrors.cvc && (
                  <p className="text-red-500 text-xs mt-1">{cardErrors.cvc}</p>
                )}
              </div>
            </div>
          </div>
          
          <button
            onClick={processCardPayment}
            disabled={processing}
            className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition disabled:bg-pink-400 mt-4"
          >
            {processing ? 'Processing...' : `Pay $${totalAmount.toFixed(2)}`}
          </button>
        </div>
      )}
      
      {/* PayPal Payment Form */}
      {paymentMethod === 'paypal' && (
        <PayPalScriptProvider options={paypalOptions}>
          <div className="space-y-4">
            <PayPalButtons
              style={{ layout: 'vertical' }}
              createOrder={(data, actions) => {
                return actions.order.create({
                  purchase_units: [{
                    amount: {
                      value: totalAmount.toFixed(2),
                      currency_code: 'USD'
                    },
                    description: 'Fashion Purchase'
                  }]
                });
              }}
              onApprove={(data, actions) => {
                return actions.order.capture().then((details) => {
                  handlePayPalSuccess(details, data);
                });
              }}
              onError={handlePayPalError}
            />
            <p className="text-sm text-gray-500 text-center mt-3">
              You will be redirected to PayPal to complete your payment
            </p>
          </div>
        </PayPalScriptProvider>
      )}
      
      {/* Security Badge */}
      <div className="mt-6 pt-4 border-t flex items-center justify-center gap-4 text-sm text-gray-500">
        <Shield className="w-4 h-4" />
        <span>Secure Payment</span>
        <span>•</span>
        <span>256-bit SSL Encryption</span>
        <span>•</span>
        <span>PCI Compliant</span>
      </div>
    </div>
  );
};

export default PaymentForm;