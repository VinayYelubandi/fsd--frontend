import { Link } from 'react-router-dom';
import { GraduationCap, Globe, Mail, MessageCircle, Code } from 'lucide-react';

const Footer = () => (
  <footer style={{ background: 'rgba(17,24,39,0.9)', borderTop: '1px solid rgba(255,255,255,0.06)' }} className="mt-auto">
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="font-heading font-bold text-lg text-white">Hub of <span className="gradient-text">Scholarships</span></span>
          </div>
          <p className="text-sm text-[#64748B] leading-relaxed">
            Connecting students with life-changing scholarship opportunities.
          </p>
          <div className="flex gap-3 mt-4">
            {[Globe, MessageCircle, Code, Mail].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#64748B] hover:text-white hover:bg-white/10 transition-colors">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {[
          { title: 'Platform', links: ['Browse Scholarships', 'Apply Now', 'Track Applications', 'Financial Aid'] },
          { title: 'Company', links: ['About Us', 'Blog', 'Careers', 'Contact'] },
          { title: 'Support', links: ['Help Center', 'Privacy Policy', 'Terms of Service', 'FAQ'] },
        ].map(({ title, links }) => (
          <div key={title}>
            <h4 className="text-sm font-semibold text-white mb-3 font-heading">{title}</h4>
            <ul className="space-y-2">
              {links.map(link => (
                <li key={link}>
                  <a href="#" className="text-sm text-[#64748B] hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-[#475569]">© 2025 Hub of Scholarships. All rights reserved.</p>
        <p className="text-xs text-[#475569]">Built with ❤️ for students worldwide</p>
      </div>
    </div>
  </footer>
);

export default Footer;
