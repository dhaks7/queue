import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { CheckCircle, Download, Eye, ShoppingCart } from 'lucide-react';

interface ReceiptProps {
  onTrackOrder: () => void;
  onNewOrder: () => void;
}

export const Receipt: React.FC<ReceiptProps> = ({ onTrackOrder, onNewOrder }) => {
  const { state } = useApp();

  if (!state.currentOrder || !state.currentOrder.receipt) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-8 text-center">
        <p className="text-gray-600">No receipt available</p>
        <button
          onClick={onNewOrder}
          className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Place New Order
        </button>
      </div>
    );
  }

  const { receipt, tokenNumber } = state.currentOrder;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Create a downloadable receipt content
    const receiptContent = `
COLLEGE CANTEEN - DIGITAL RECEIPT
================================
Order ID: ${receipt.orderId}
Token Number: ${receipt.tokenNumber}
Date: ${receipt.timestamp.toLocaleString()}

Student Details:
Name: ${receipt.studentName}
Department: ${receipt.department}

Items Ordered:
${receipt.items.map(item => 
  `${item.name} x${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}${item.customization ? `\n  Note: ${item.customization}` : ''}`
).join('\n')}

Summary:
Subtotal: ₹${receipt.subtotal.toFixed(2)}
Tax (5%): ₹${receipt.tax.toFixed(2)}
Total: ₹${receipt.total.toFixed(2)}

Payment Method: ${receipt.paymentMethod}
Payment Status: COMPLETED

Thank you for your order!
Please show this receipt when collecting your order.
    `.trim();

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Receipt-${receipt.tokenNumber}.txt`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Success Message */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
        <CheckCircle size={48} className="mx-auto text-green-600 mb-4" />
        <h2 className="text-2xl font-bold text-green-800 mb-2">Payment Successful!</h2>
        <p className="text-green-700">Your order has been confirmed and added to the queue.</p>
        <div className="mt-4 bg-green-100 text-green-800 py-2 px-4 rounded-lg inline-block">
          <span className="text-lg font-bold">Token Number: {tokenNumber}</span>
        </div>
      </div>

      {/* Digital Receipt */}
      <div id="receipt" className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Receipt Header */}
        <div className="bg-blue-600 text-white p-6 text-center">
          <h1 className="text-2xl font-bold">COLLEGE CANTEEN</h1>
          <p className="text-blue-200">Digital Receipt</p>
        </div>

        {/* Receipt Body */}
        <div className="p-6 space-y-6">
          {/* Order Info */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Order ID:</p>
              <p className="font-medium">{receipt.orderId}</p>
            </div>
            <div>
              <p className="text-gray-600">Token Number:</p>
              <p className="font-medium text-lg text-blue-600">{receipt.tokenNumber}</p>
            </div>
            <div>
              <p className="text-gray-600">Date & Time:</p>
              <p className="font-medium">{receipt.timestamp.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-600">Payment Status:</p>
              <p className="font-medium text-green-600">COMPLETED</p>
            </div>
          </div>

          {/* Student Details */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-gray-900 mb-3">Student Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Name:</p>
                <p className="font-medium">{receipt.studentName}</p>
              </div>
              <div>
                <p className="text-gray-600">Department:</p>
                <p className="font-medium">{receipt.department}</p>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-gray-900 mb-3">Items Ordered</h3>
            <div className="space-y-3">
              {receipt.items.map((item, index) => (
                <div key={index} className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity} × ₹{item.price}</p>
                    {item.customization && (
                      <p className="text-sm text-blue-600">Note: {item.customization}</p>
                    )}
                  </div>
                  <span className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="border-t pt-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span>₹{receipt.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax (5%):</span>
                <span>₹{receipt.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-2">
                <span>Total:</span>
                <span className="text-green-600">₹{receipt.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="border-t pt-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Payment Method:</span>
              <span className="font-medium capitalize">{receipt.paymentMethod} Payment</span>
            </div>
          </div>
        </div>

        {/* Receipt Footer */}
        <div className="bg-gray-50 p-4 text-center text-sm text-gray-600">
          <p className="mb-2">Thank you for your order!</p>
          <p>Please show this receipt when collecting your order.</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={onTrackOrder}
          className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
        >
          <Eye size={20} className="mr-2" />
          Track Order
        </button>
        <button
          onClick={handleDownload}
          className="bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors flex items-center"
        >
          <Download size={20} className="mr-2" />
          Download
        </button>
        <button
          onClick={onNewOrder}
          className="bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center"
        >
          <ShoppingCart size={20} className="mr-2" />
          New Order
        </button>
      </div>
    </div>
  );
};