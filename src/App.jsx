import React from 'react';
import logo from './assets/logo.jpeg';

const App = () => {
  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col items-center justify-center p-6 font-sans">
      
      {/* قسم اللوجو - مكبر ومع تأثير ظل ناعم */}
      <div className="relative mb-12">
        <div className="absolute inset-0 bg-blue-400 opacity-20 blur-3xl rounded-full"></div>
        <img 
          src={logo} 
          alt="Logo" 
          className="relative w-64 h-64 md:w-80 md:h-80 object-contain rounded-full shadow-2xl border-8 border-white"
        />
      </div>

      {/* نص Coming Soon بتصميم عريض وقوي */}
      <div className="text-center">
        <h1 className="text-5xl md:text-8xl text-red-600/80 font-black text-gray-800 tracking-[0.2em] uppercase mb-4">
          Coming Soon
        </h1>
        
        {/* الخط المضيء تحت الكلمة */}
     {/* الخط المضيء - تم تقليل سماكته لزيادة الأناقة */}
      <div className="w-48 mx-auto h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_20px_rgba(59,130,246,0.6)] mb-10"></div>

      {/* النص الرئيسي بتأثير تدريجي */}
      <p className="bg-gradient-to-b from-gray-800 to-gray-500 bg-clip-text text-transparent text-xl md:text-2xl font-semibold tracking-wide mb-12">
      We are preparing something amazing.. Stay tuned, coming soon
      </p>

      {/* تذييل الصفحة العصري (Footer) */}
      <div className="absolute bottom-12 flex flex-col items-center gap-4">
        
        {/* زر Stay Tuned بتصميم كبسولة زجاجية */}
        <div className="group relative cursor-pointer">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          
       
        </div>

        {/* خط توضيحي بسيط جداً */}
        <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-2">
          © 2026 WEGO STATION
        </p>
      </div>
    </div>
  </div>
  );
};

export default App;