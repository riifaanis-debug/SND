
import React, { useState } from 'react';
import Invoice from './components/Invoice';
import Receipt from './components/Receipt';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'invoice' | 'receipt'>('invoice');

  return (
    <div className="min-h-screen py-4 px-2 md:py-8 md:px-4 flex flex-col items-center bg-gray-100 gap-6">
      {/* Navigation Tabs */}
      <div className="no-print flex bg-white p-1 rounded-xl shadow-sm border border-gray-200 w-full max-w-[400px]">
        <button 
          onClick={() => setActiveTab('invoice')}
          className={`flex-1 py-2 px-4 rounded-lg font-bold text-sm transition-all ${activeTab === 'invoice' ? 'bg-[#1a1124] text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          عرض الفاتورة
        </button>
        <button 
          onClick={() => setActiveTab('receipt')}
          className={`flex-1 py-2 px-4 rounded-lg font-bold text-sm transition-all ${activeTab === 'receipt' ? 'bg-[#1a1124] text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          سند القبض
        </button>
      </div>

      <div className="w-full flex justify-center">
        {activeTab === 'invoice' ? <Invoice /> : <Receipt />}
      </div>
    </div>
  );
};

export default App;
