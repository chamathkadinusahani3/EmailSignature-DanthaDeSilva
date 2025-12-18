import React from 'react';
import NutyreLogo from "../assets/nutyre.png";
import AnuraTyresLogo from "../assets/anuratyre.png";
export function EmailSignaturePreview() {
  return <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        

        {/* Email Signature Container */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-xl p-8">
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8 mb-8">
  {/* LEFT COLUMN: Brand Logos */}
  <div className="flex flex-col items-center gap-5 lg:border-r border-gray-200 lg:pr-8">
    {/* Main Logo */}
    <div>
      <img
        src="https://thetyrestation.lk/img/logo.png"
        alt="The Tyre Station"
        className="w-34 h-auto rounded-lg"
      />
    </div>

    {/* Nutyre Logo */}
    <div>
      <img
        src={NutyreLogo}
        alt="Nutyre"
        className="w-26 h-auto rounded-md"
      />
    </div>

    {/* Anura Tyres Logo */}
    <div className="bg-gray-50 p-2 rounded">
      <img
        src={AnuraTyresLogo}
        alt="Anura Tyres"
        className="w-26 h-auto rounded-md"
      />
    </div>
  </div>

  {/* RIGHT COLUMN: Executive Details */}
  <div className="lg:pl-8">
    {/* Name */}
    <h2 className="text-3xl font-bold text-gray-900 tracking-wide uppercase mb-1.5">
      DANTHA DE SILVA
    </h2>

    {/* Designation */}
    <p className="text-[25px] text-gray-600 font-medium mb-1">
      Group CEO
    </p>

    {/* Company Name */}
    <p className="text-xl text-amber-600 font-semibold tracking-wide mb-5">
      THE TYRE STATION (PVT) LTD
    </p>

    {/* Divider */}
    <div className="h-px bg-gradient-to-r from-gray-300 to-transparent mb-5"></div>

    {/* Contact Information */}
    <div className="space-y-3">
      {/* Address */}
      <div className="flex items-start gap-2.5">
        <img src="https://cdn-icons-png.flaticon.com/512/684/684908.png" alt="Location" className="w-4 h-4 mt-0.5 opacity-70" />
        <p className="text-[20px] text-gray-700 leading-relaxed">
          No. 278/2, Highlevel Road, Mahalwarawa Junction,
          <br />
          Pannipitiya, Sri Lanka
        </p>
      </div>

      {/* Phone */}
      <div className="flex items-center gap-2.5">
        <img src="https://cdn-icons-png.flaticon.com/512/597/597177.png" alt="Phone" className="w-4 h-4 opacity-70" />
        <a href="tel:+94779221474" className="text-[20px] text-[#007acc] font-medium hover:text-[#0096ff] transition-colors">
          +94 77 922 1474
        </a>
      </div>

      {/* Email */}
      <div className="flex items-center gap-2.5">
        <img src="https://cdn-icons-png.flaticon.com/512/732/732200.png" alt="Email" className="w-4 h-4 opacity-70" />
        <a href="mailto:corporatesales@thetyrestation.lk" className="text-[20px] text-[#007acc] font-medium hover:text-[#0096ff] transition-colors">
          danthadesilva@thetyrestation.lk
        </a>
      </div>
    </div>
{/* Bottom Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8"></div>

          {/* Bottom Section: Partner Logos + CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Partner Logos */}
            <div className="flex items-center gap-2">
              <img src="https://thetyrestation.lk/img/homePage/logo-slider/KintoImage.png" alt="Kinto Tyres" className="h-6 w-auto opacity-90" />
              <img src="https://thetyrestation.lk/img/homePage/logo-slider/kapsen.png" alt="Kapsen" className="h-4 w-auto opacity-90" />
              <img src="https://cdn-ijhhn.nitrocdn.com/ThzaHFdXXJPDdLTIdJborPZtNdRxAuuJ/assets/images/optimized/rev-b208193/www.compresstech.com.ph/wp-content/uploads/2024/03/eagle-pro-brands-2.jpg" alt="Eagle Pro" className="h-14  opacity-90 rounded    mb-3" />
            </div>

            {/* CTA Button */}
            <a href="https://thetyrestation.lk" target="_blank" rel="noopener noreferrer" className="inline-block bg-gradient-to-br from-[#007acc] to-[#005a9e] text-white text-sm font-semibold px-7 py-2.5 rounded-full shadow-lg shadow-[#007acc]/20 hover:shadow-xl hover:shadow-[#007acc]/30 hover:scale-105 transition-all duration-200">
              Visit Our Website
            </a>
          </div>
    
  </div>
  
</div>


          
        </div>

        {/* Instructions */}
        
      </div>
    </div>;
}