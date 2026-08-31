import React from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const TikTokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export default function ContactPage() {
  const socialMedias = [
    {
      name: 'Instagram',
      username: '@kingronal21',
      icon: InstagramIcon,
      color: 'bg-[#e74c3c]',
      href: 'https://instagram.com/kingronal21',
    },
    {
      name: 'TikTok',
      username: '@kingronal21',
      icon: TikTokIcon,
      color: 'bg-[#1a1a1a]',
      href: 'https://tiktok.com/@kingronal21',
    },
    {
      name: 'YouTube',
      username: '@kingronal21',
      icon: YoutubeIcon,
      color: 'bg-[#e74c3c]',
      href: 'https://youtube.com/@kingronal21',
    },
    {
      name: 'Email',
      username: 'ronallionnardo21@gmail.com',
      icon: Mail,
      color: 'bg-[#f5a623]',
      href: 'ronallionnardo21@gmail.com',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto w-full py-4 md:py-6 px-2 md:px-0">
      <div className="bg-white border-4 border-[#1a1a1a] p-6 md:p-8 shadow-[6px_6px_0px_0px_#1a1a1a]">
        <h2 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 flex items-center gap-2 md:gap-3 text-[#1a1a1a]">
          <Mail className="w-6 h-6 md:w-8 md:h-8 text-[#f5a623]" />
          Hubungi Kami
        </h2>
        
        <p className="text-sm md:text-base text-[#4a4a4a] font-sans mb-6 md:mb-8">
          Ikuti dan hubungi kami melalui media sosial di bawah ini untuk pertanyaan, kerja sama, atau laporan penipuan.
        </p>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {socialMedias.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 md:gap-4 bg-[#f5f0eb] border-2 border-[#1a1a1a] p-4 md:p-5 shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
              >
                <div className={`${social.color} text-white p-2.5 md:p-3 border-2 border-[#1a1a1a] flex-shrink-0`}>
                  <Icon className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-black text-[#1a1a1a] text-sm md:text-base uppercase">
                    {social.name}
                  </h3>
                  <p className="text-xs md:text-sm text-[#4a4a4a] font-sans truncate">
                    {social.username}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-[#1a1a1a] flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}