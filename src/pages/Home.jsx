import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Trophy, FileText, BookOpen, Users, DollarSign, TrendingUp, CheckCircle, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';

const stats = [
  { label: 'Scholarships Listed', value: '2,500+', icon: Trophy, color: '#4F46E5' },
  { label: 'Students Helped', value: '45,000+', icon: Users, color: '#06B6D4' },
  { label: 'Total Aid Awarded', value: '$2.8M+', icon: DollarSign, color: '#F59E0B' },
  { label: 'Success Rate', value: '78%', icon: TrendingUp, color: '#10B981' },
];

const features = [
  { icon: Search, title: 'Smart Search', desc: 'Advanced filters to find scholarships matching your profile, GPA, and field of study.', color: '#4F46E5' },
  { icon: FileText, title: 'Easy Applications', desc: 'Apply to multiple scholarships with your pre-filled profile and track everything in one place.', color: '#06B6D4' },
  { icon: TrendingUp, title: 'Real-time Tracking', desc: 'Monitor your application status with live updates from reviewed to approved.', color: '#10B981' },
  { icon: BookOpen, title: 'Resource Library', desc: 'Tips, guides, and templates to strengthen every scholarship application.', color: '#F59E0B' },
];

const testimonials = [
  { name: 'Sophia Chen', role: 'Computer Science, MIT', text: 'Hub of Scholarships helped me find 3 scholarships I never knew existed. The tracking feature is brilliant!', amount: '$15,000', avatar: 'SC' },
  { name: 'Marcus Johnson', role: 'Pre-Med, Johns Hopkins', text: 'The application process is so streamlined. I applied to 10 scholarships in just one afternoon.', amount: '$22,000', avatar: 'MJ' },
  { name: 'Priya Patel', role: 'Engineering, Stanford', text: 'The deadline reminders saved me from missing two important scholarships. Absolutely essential!', amount: '$18,500', avatar: 'PP' },
];

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="page-wrapper">
      <div className="mesh-bg" />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 pb-20">
        <div className="text-center max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6"
              style={{ background: 'rgba(79,70,229,0.15)', border: '1px solid rgba(79,70,229,0.3)', color: '#A5B4FC' }}>
              <Star size={12} className="text-amber-400" />
              #1 Scholarship Discovery Platform
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white leading-tight mb-6">
            Fund Your{' '}
            <span className="gradient-text">Future</span>
            <br />With Scholarships
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }}
            className="text-lg text-[#94A3B8] max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover thousands of scholarships, apply seamlessly, and track your applications — all in one beautiful platform designed for ambitious students.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isAuthenticated ? (
              <Link to={user?.role === 'ADMIN' ? '/admin' : '/dashboard'}
                className="btn-primary text-base px-8 py-3.5 flex items-center gap-2">
                Go to Dashboard <ArrowRight size={18} />
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn-primary text-base px-8 py-3.5 flex items-center gap-2">
                  Start Your Journey <ArrowRight size={18} />
                </Link>
                <Link to="/scholarships" className="btn-ghost text-base px-8 py-3.5 flex items-center gap-2">
                  <Search size={18} /> Browse Scholarships
                </Link>
              </>
            )}
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-[#64748B]">
            {['Free to use', 'No hidden fees', '2,500+ scholarships', '24/7 support'].map(item => (
              <div key={item} className="flex items-center gap-1.5">
                <CheckCircle size={14} className="text-green-400" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(({ label, value, icon: Icon, color }, i) => (
              <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="stat-card text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{ background: `${color}20` }}>
                  <Icon size={22} style={{ color }} />
                </div>
                <p className="font-display font-bold text-2xl text-white">{value}</p>
                <p className="text-xs text-[#64748B] mt-1">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl text-white mb-3">
              Everything You Need to <span className="gradient-text">Succeed</span>
            </h2>
            <p className="text-[#64748B] max-w-xl mx-auto">
              From discovery to acceptance, Hub of Scholarships guides you through every step of the scholarship journey.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass-card p-6 group hover:border-[#4F46E5]/30 transition-colors">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: `${color}18` }}>
                  <Icon size={21} style={{ color }} />
                </div>
                <h3 className="font-heading font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl text-white mb-3">
              Students <span className="gradient-accent-text">Love</span> Hub of Scholarships
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map(({ name, role, text, amount, avatar }, i) => (
              <motion.div key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold">
                    {avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{name}</p>
                    <p className="text-xs text-[#64748B]">{role}</p>
                  </div>
                  <div className="ml-auto badge badge-success">{amount}</div>
                </div>
                <p className="text-sm text-[#94A3B8] leading-relaxed italic">"{text}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={13} className="text-amber-400 fill-amber-400" />)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="glass-card p-12 relative overflow-hidden">
            <div className="absolute inset-0 gradient-card opacity-60" />
            <div className="relative z-10">
              <h2 className="font-heading font-bold text-3xl text-white mb-4">
                Ready to Find Your <span className="gradient-text">Scholarship?</span>
              </h2>
              <p className="text-[#94A3B8] mb-8 text-lg">
                Join 45,000+ students who've already discovered life-changing opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register" className="btn-primary text-base px-8 py-3.5 flex items-center justify-center gap-2">
                  Get Started — It's Free <ArrowRight size={18} />
                </Link>
                <Link to="/scholarships" className="btn-ghost text-base px-8 py-3.5">Browse Scholarships</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
