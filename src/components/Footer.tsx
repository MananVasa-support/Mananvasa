import React from 'react';

export default function Footer() {

  return (
    <footer className="bg-[#0A0A0A] pt-20 pb-10 px-6 border-t-[2px] border-t-[#CC0000]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/8">
          
          <div className="md:col-span-1 flex flex-col">
            <span className="font-cormorant font-bold text-[22px] text-white tracking-[0.1em] uppercase">
              MANAN VASA
            </span>
            <span className="font-light text-[12px] text-[#555] mt-1">
              Business Transformation Architect
            </span>
            <span className="font-light text-[12px] text-[#444] mt-1">
              Altus Corp · Founded 2004 · Mumbai
            </span>
            <span className="font-medium text-[12px] text-[#CC0000] mt-4">
              #NoGyaanOnlyGain
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-medium text-[11px] text-[#555] tracking-widest uppercase mb-4">
              Navigate
            </span>
            <div className="flex flex-col gap-3">
              {['Results', 'Work With Manan', 'Philosophy', 'FAQ', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} className="font-light text-[14px] text-[#666] hover:text-[#CC0000] transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-medium text-[11px] text-[#555] tracking-widest uppercase mb-4">
              Contact
            </span>
            <div className="flex flex-col gap-3 font-light text-[14px] text-[#666]">
              <a href="tel:+918097010410" className="hover:text-[#CC0000] transition-colors">+91 80970 10410 (direct)</a>
              <a href="tel:+919868698686" className="hover:text-[#CC0000] transition-colors">+91 98686 98686 (office)</a>
              <a href="mailto:manan@altuscorp.in" className="hover:text-[#CC0000] transition-colors">manan@altuscorp.in</a>
              <span>Goregaon East, Mumbai 400063</span>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-medium text-[11px] text-[#555] tracking-widest uppercase mb-4">
              Follow the Work
            </span>
            <div className="flex flex-col gap-3">
              <a href="https://www.linkedin.com/in/mananvasa?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="font-light text-[14px] text-[#666] hover:text-[#CC0000] transition-colors">LinkedIn</a>
              <a href="https://youtube.com/@manan_vasa?si=1E8rkZFTKpV-agNh" target="_blank" rel="noopener noreferrer" className="font-light text-[14px] text-[#666] hover:text-[#CC0000] transition-colors">YouTube</a>
              <a href="https://www.instagram.com/mananvasaofficial?igsh=MWd0amZvZHo0NXliMQ==" target="_blank" rel="noopener noreferrer" className="font-light text-[14px] text-[#666] hover:text-[#CC0000] transition-colors">Instagram</a>
              <a href="https://www.facebook.com/share/18fi9cwEMS/" target="_blank" rel="noopener noreferrer" className="font-light text-[14px] text-[#666] hover:text-[#CC0000] transition-colors">Facebook</a>
            </div>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-4">
          <div className="font-light text-[12px] text-[#444] text-center md:text-left">
            © 2025 Manan Vasa · Altus Corp · All rights reserved
          </div>
          <div className="flex items-center gap-4 font-light text-[12px] text-[#444]">
            <a href="#" className="hover:text-[#666] transition-colors">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-[#666] transition-colors">Terms of Use</a>
            <span>·</span>
            <a href="#" className="hover:text-[#666] transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
