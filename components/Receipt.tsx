
import React from 'react';

const Receipt: React.FC = () => {
  const receiptData = {
    number: 'RC-252199-01',
    date: '07 / 01 / 2026 م',
    clientName: 'محمد بن مسفر بن ذيب آل عبدان',
    amountNumber: '99,400.28',
    amountWords: 'تسعة وتسعون ألفاً وأربعمائة ريال وثمانية وعشرون هللة فقط لا غير',
    paymentMethod: 'حوالة محلية واردة',
    purpose: 'سداد كامل أتعاب ريفانس المالية بموجب العقد رقم 000252199',
    bankInfo: {
      beneficiary: 'Rifanis Establishment Finance',
      iban: 'SA8280205279830222121017'
    }
  };

  return (
    <div className="receipt-container bg-white shadow-xl rounded-lg w-full max-w-[850px] flex flex-col relative p-6 md:p-12 text-right overflow-hidden border-t-8 border-[#b59a5a]">
      
      {/* Background Watermark Placeholder */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
        <span className="text-[150px] font-black rotate-[-35deg]">RIFANIS</span>
      </div>

      {/* Header Section */}
      <div className="flex justify-between items-start mb-8 relative z-10 border-b-2 border-gray-50 pb-6">
        <div className="flex flex-col items-start text-left">
           <div className="w-14 h-14 bg-[#3d3d3d] flex items-center justify-center rounded-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-full border-2 border-[#b59a5a] opacity-50"></div>
              <span className="text-[#b59a5a] text-2xl font-black">RF</span>
           </div>
           <div className="mt-2 text-left">
             <div className="text-xs font-bold text-gray-400 tracking-widest uppercase">Rifanis Finance</div>
             <div className="text-[10px] text-gray-400">CR: 7038821125</div>
           </div>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="text-3xl md:text-5xl font-black text-[#1a1124] mb-1">سند قبض</h1>
          <div className="h-1 w-20 bg-[#b59a5a] rounded-full"></div>
          <span className="text-gray-400 text-xs mt-2">RECEIPT VOUCHER</span>
        </div>

        <div className="flex flex-col items-end gap-2 text-sm font-bold">
           <div className="flex gap-2">
             <span className="text-gray-500">الرقم:</span>
             <span className="text-[#1a1124]">{receiptData.number}</span>
           </div>
           <div className="flex gap-2">
             <span className="text-gray-500">التاريخ:</span>
             <span className="text-[#1a1124]">{receiptData.date}</span>
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 space-y-6">
        
        {/* Amount Box */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-gray-50 p-5 rounded-2xl border-r-8 border-[#1a1124]">
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold text-gray-600">استلمنا مبلغ وقدره:</span>
            <div className="bg-white border-2 border-[#b59a5a] px-6 py-2 rounded-xl shadow-inner">
              <span className="text-2xl font-black text-[#b59a5a]">{receiptData.amountNumber}</span>
              <span className="mr-2 font-bold text-gray-400 text-sm">ريال سعودي</span>
            </div>
          </div>
        </div>

        {/* Basic Details */}
        <div className="space-y-4 px-2">
          <div className="flex flex-col md:flex-row border-b border-gray-100 pb-3 gap-2 md:gap-0">
            <span className="min-w-[120px] text-gray-500 font-bold">من السيد / السادة:</span>
            <span className="text-lg font-black text-[#1a1124]">{receiptData.clientName}</span>
          </div>

          <div className="flex flex-col md:flex-row border-b border-gray-100 pb-3 gap-2 md:gap-0">
            <span className="min-w-[120px] text-gray-500 font-bold">وذلك مقابل:</span>
            <span className="text-base font-bold text-gray-700 leading-relaxed">{receiptData.purpose}</span>
          </div>

          <div className="flex flex-col md:flex-row border-b border-gray-100 pb-3 gap-2 md:gap-0">
            <span className="min-w-[120px] text-gray-500 font-bold">فقط وقدره:</span>
            <span className="text-base font-bold text-[#b59a5a] italic underline decoration-dotted underline-offset-8">
              {receiptData.amountWords}
            </span>
          </div>

          <div className="flex flex-col md:flex-row border-b border-gray-100 pb-3 gap-2 md:gap-0">
            <span className="min-w-[120px] text-gray-500 font-bold">طريقة الدفع:</span>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 bg-green-50 w-fit px-3 py-1 rounded-full border border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-700 font-bold text-sm">{receiptData.paymentMethod}</span>
              </div>
              <div className="space-y-1 text-right opacity-80">
                <div className="flex items-center gap-2 text-[11px] text-gray-500">
                  <span className="font-bold underline decoration-[#b59a5a]/30">إلى حساب الطرف الأول:</span>
                  <span className="font-mono text-gray-700 tracking-wider font-black">{receiptData.bankInfo.iban}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Terms Section */}
        <div className="bg-[#fcfaf4] border border-[#b59a5a]/20 rounded-2xl p-6 mt-4 shadow-sm">
          <h3 className="text-[#b59a5a] font-black text-xl mb-6 border-b border-[#b59a5a]/30 pb-2 inline-block">قسم البنود والالتزامات:</h3>
          <div className="space-y-5 text-gray-800 text-sm leading-relaxed text-justify">
            <div className="flex gap-2">
              <span className="font-black text-[#1a1124] shrink-0">أولًا:</span>
              <p><span className="text-red-600 font-bold">يقر الطرف الأول</span> باستلام كامل قيمة المبلغ المستحق من الطرف الثاني بموجب الفاتورة محل هذا السند، ويُعد هذا السداد سدادًا نهائيًا ومبرئًا للذمة المالية ولا يترتب عليه أي مطالبات مالية مستقبلية متعلقة بذات العقد.</p>
            </div>
            
            <div className="flex gap-2">
              <span className="font-black text-[#1a1124] shrink-0">ثانيًا:</span>
              <p><span className="text-red-600 font-bold">يلتزم الطرف الأول</span>، بعد تمام السداد، بمتابعة وتنفيذ كافة الإجراءات النظامية والتعاقدية المتعلقة بالعقد محل هذا السند، وبما يحقق مصلحة الطرف الثاني، ودون أي تأخير أو تسويف.</p>
            </div>

            <div className="flex gap-2">
              <span className="font-black text-[#1a1124] shrink-0">ثالثًا:</span>
              <div>
                <p className="mb-2"><span className="text-red-600 font-bold">يلتزم الطرف الأول</span> بمتابعة وإنهاء جميع إجراءات محكمة التنفيذ المرتبطة بالعقد، بما يشمل على سبيل المثال لا الحصر:</p>
                <ul className="list-disc list-inside pr-4 space-y-1 text-gray-600 font-bold">
                  <li>رفع إيقاف الخدمات</li>
                  <li>رفع جميع إجراءات الحجز والتنفيذ</li>
                  <li>إنهاء القيود المفروضة على الأرصدة والحسابات البنكية</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-2">
              <span className="font-black text-[#1a1124] shrink-0">رابعًا:</span>
              <p><span className="text-red-600 font-bold">يلتزم الطرف الأول</span> بمتابعة وتقديم طلب تحديث السجل الائتماني لدى الجهات المختصة، بما يعكس سداد الالتزام محل هذا السند وفق الأنظمة المعمول بها.</p>
            </div>

            <div className="flex gap-2">
              <span className="font-black text-[#1a1124] shrink-0">خامسًا:</span>
              <div>
                <p className="mb-2"><span className="text-red-600 font-bold">يلتزم الطرف الأول</span> بمتابعة وإنهاء جميع إجراءات التمويل العقاري ذات الصلة، بما في ذلك:</p>
                <ul className="list-disc list-inside pr-4 space-y-1 text-gray-600 font-bold">
                  <li>إجراءات الإفراغ</li>
                  <li>نقل ملكية الصك</li>
                  <li>التنسيق مع جميع الجهات ذات العلاقة حتى اكتمال الإجراء نظامًا</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-2">
              <span className="font-black text-[#1a1124] shrink-0">سادسًا:</span>
              <p><span className="text-red-600 font-bold">يلتزم الطرف الأول</span> بعدم اتخاذ أي إجراء أو الامتناع عن أي تصرف من شأنه تعطيل أو تأخير تنفيذ الالتزامات الواردة في هذا السند، ويتحمل كامل المسؤولية النظامية في حال الإخلال بذلك.</p>
            </div>

            <div className="flex gap-2">
              <span className="font-black text-[#1a1124] shrink-0">سابعًا:</span>
              <p><span className="text-red-600 font-bold">يلتزم الطرف الأول</span> بالتجاوب الكامل مع جميع طلبات الطرف الثاني، والرد على كافة استفساراته، ومتابعة وإنهاء جميع إجراءاته ذات العلاقة دون أي تأخير أو مماطلة، وتقديم الدعم والمساعدة والمشورة اللازمة متى ما طُلب منه ذلك.</p>
            </div>

            <div className="flex gap-2 border-t border-red-100 pt-4">
              <span className="font-black text-red-600 shrink-0">ثامنًا:</span>
              <p className="font-bold text-red-600 italic">يُعد هذا السند حجة ملزمة للطرف الأول بما ورد فيه من التزامات، ويحق للطرف الثاني الرجوع عليه نظامًا وقانونًا في حال الإخلال بأي بند من بنوده دون الحاجة إلى إنذار أو إشعار مسبق.</p>
            </div>
          </div>
        </div>

        {/* Signatures Area */}
        <div className="mt-8 grid grid-cols-2 gap-8 border-t border-gray-100 pt-8">
          <div className="flex flex-col items-center">
            <span className="text-gray-400 text-xs mb-8">توقيع المستلم (المحاسبة)</span>
            <div className="relative">
              <div className="w-32 h-32 border-4 border-[#b59a5a]/30 rounded-full flex items-center justify-center relative overflow-hidden rotate-12">
                <div className="absolute inset-2 border border-[#b59a5a]/20 rounded-full"></div>
                <div className="text-[#b59a5a]/40 text-[10px] font-black text-center select-none">
                  مجموعة ريفانس المالية<br/>
                  RIFANIS FINANCE<br/>
                  7038821125
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[#1a1124]/60 italic text-xl select-none">
                Approved
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-gray-400 text-xs mb-8">ختم المؤسسة</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-10 text-center">
        <div className="text-[10px] text-gray-400 mb-4 flex justify-center gap-6 font-bold">
           <span>966125911227</span>
           <span>info@rifans.net</span>
           <span>www.rifanss.com</span>
        </div>
        <div className="bg-[#1a1124] text-white py-2 text-[8px] md:text-[10px] uppercase tracking-[0.2em]">
          Official Receipt - Rifanis Financial Company Limited Liability Company
        </div>
      </div>

      {/* Print Button */}
      <button 
        onClick={() => window.print()}
        className="no-print fixed bottom-4 left-4 bg-[#1a1124] text-white p-3 rounded-full shadow-lg hover:bg-black transition-transform hover:scale-105 active:scale-95 flex items-center gap-2 z-50"
      >
        <span className="hidden md:inline">طباعة السند</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
        </svg>
      </button>
    </div>
  );
};

export default Receipt;
