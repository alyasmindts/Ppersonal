import React, { useState, useEffect, useRef } from 'react';

// ==================== HOOK: useInView ====================
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [threshold]);

  return { ref, isVisible };
}

// ==================== ANIMATED SECTION ====================
function AnimatedSection({ children, className = '', animation = 'fadeInUp' }: {
  children: React.ReactNode;
  className?: string;
  animation?: 'fadeInUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scaleIn';
}) {
  const { ref, isVisible } = useInView();
  const animMap: Record<string, string> = {
    fadeInUp: 'animate-fade-in-up',
    fadeIn: 'animate-fade-in',
    slideLeft: 'animate-slide-left',
    slideRight: 'animate-slide-right',
    scaleIn: 'animate-scale-in',
  };

  return (
    <div
      ref={ref}
      className={`${isVisible ? animMap[animation] : 'opacity-0'} ${className}`}
    >
      {children}
    </div>
  );
}

// ==================== NAVBAR ====================
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const links = [
    { href: '#beranda', label: 'Beranda' },
    { href: '#tentang', label: 'Tentang' },
    { href: '#keahlian', label: 'Keahlian' },
    { href: '#pengalaman', label: 'Pengalaman' },
    { href: '#portfolio', label: 'Portofolio' },
    { href: '#video', label: 'Video' },
    { href: '#filosofi', label: 'Filosofi' },
    { href: '#testimoni', label: 'Testimoni' },
    { href: '#kontak', label: 'Kontak' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#beranda" className={`font-serif font-bold text-lg lg:text-xl transition-colors ${scrolled ? 'text-primary-800' : 'text-white'}`}>
            Agustus Mei<span className={scrolled ? 'text-accent-500' : 'text-warm-400'}>.</span>
          </a>

          <div className="hidden lg:flex items-center gap-6">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className={`nav-link text-sm font-medium transition-colors ${scrolled ? 'text-gray-600 hover:text-primary-700' : 'text-white/90 hover:text-white'}`}
              >
                {l.label}
              </a>
            ))}
            <a href="#kontak" className="ml-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 hover:scale-105">
              Hubungi Saya
            </a>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2">
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 transition-all duration-300 ${scrolled ? 'bg-gray-700' : 'bg-white'} ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 transition-all duration-300 ${scrolled ? 'bg-gray-700' : 'bg-white'} ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 transition-all duration-300 ${scrolled ? 'bg-gray-700' : 'bg-white'} ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-lg shadow-xl border-t">
          <div className="px-4 py-4 space-y-1">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-700 font-medium transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a href="#kontak" onClick={() => setMobileOpen(false)} className="block mt-3 text-center px-5 py-3 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold">
              Hubungi Saya
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

// ==================== HERO SECTION ====================
function HeroSection() {
  return (
    <section id="beranda" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-warm-400/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-white/90 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Guru SD | Edukator Digital | Public Speaker
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4">
              Halo, Saya<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-300 to-warm-500">
                Agustus Mei,
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-200 to-accent-300">
                S.Pd.
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-white/80 mb-8 max-w-lg leading-relaxed">
              Mendidik dengan hati, menginspirasi dengan karya, dan bertumbuh bersama teknologi.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#tentang" className="px-8 py-4 rounded-full bg-white text-primary-800 font-bold hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:scale-105">
                Kenali Saya
              </a>
              <a href="#kontak" className="px-8 py-4 rounded-full glass-card text-white font-bold hover:bg-white/20 transition-all duration-300 hover:scale-105">
                Hubungi Saya
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6">
              {['Public Speaking', 'Pembelajaran Kreatif', 'Digital Marketing', 'Literasi Digital'].map((tag) => (
                <span key={tag} className="text-white/70 text-sm flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-warm-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end animate-fade-in-up delay-300">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-warm-400/30 via-accent-500/30 to-primary-500/30 rounded-full blur-2xl animate-pulse-glow" />
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl animate-float">
                <img
                  src="https://www.image2url.com/r2/default/images/1780710533234-2c1541be-8490-4689-a919-78da9f4d6b4c.png"
                  alt="Agustus Mei, S.Pd."
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    const parent = (e.target as HTMLImageElement).parentElement;
                    if (parent) {
                      parent.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white text-6xl font-serif font-bold">AM</div>`;
                    }
                  }}
                />
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 px-4 py-2 rounded-xl bg-white shadow-xl animate-float" style={{ animationDelay: '0.5s' }}>
                <p className="text-xs text-gray-500">Profesi</p>
                <p className="text-sm font-bold text-primary-700">Guru SD</p>
              </div>
              <div className="absolute bottom-8 -left-8 px-4 py-2 rounded-xl bg-white shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                <p className="text-xs text-gray-500">Instansi</p>
                <p className="text-sm font-bold text-accent-700">SD MIB</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}

// ==================== SECTION HEADER ====================
function SectionHeader({ badge, title, subtitle, light = false }: {
  badge: string;
  title: string;
  subtitle: string;
  light?: boolean;
}) {
  return (
    <div className="text-center mb-16">
      <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4 ${light ? 'bg-white/10 text-white/80' : 'bg-primary-50 text-primary-600'}`}>
        {badge}
      </span>
      <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${light ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h2>
      <div className="section-divider mx-auto mb-6" />
      <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${light ? 'text-white/70' : 'text-gray-500'}`}>
        {subtitle}
      </p>
    </div>
  );
}

// ==================== ABOUT SECTION ====================
function AboutSection() {
  return (
    <section id="tentang" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Tentang Saya"
            title="Profil Singkat"
            subtitle="Seorang Guru Sekolah Dasar yang memiliki semangat tinggi dalam menciptakan pembelajaran yang kreatif, menyenangkan, dan relevan dengan perkembangan zaman."
          />
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <AnimatedSection animation="slideLeft">
            <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-3xl p-8 lg:p-10">
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-6">Informasi Pribadi</h3>
              <div className="space-y-4">
                {[
                  { label: 'Nama', value: 'Agustus Mei, S.Pd.' },
                  { label: 'Profesi', value: 'Guru Sekolah Dasar' },
                  { label: 'Instansi', value: 'SD MAJU INDONESIA BERSAMA' },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <p className="font-semibold text-gray-900">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <h4 className="font-bold text-gray-900 mb-4">Visi Pribadi</h4>
                <blockquote className="italic text-primary-700 border-l-4 border-accent-400 pl-4 py-2 bg-white rounded-r-xl">
                  "Menjadi pendidik yang mampu menginspirasi generasi masa depan melalui pembelajaran yang kreatif, inovatif, dan berbasis teknologi."
                </blockquote>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="slideRight">
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-6">Keahlian Utama</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Public Speaking', 'Pembelajaran Inovatif', 'Digital Marketing',
                    'Presentasi Profesional', 'Content Creation', 'Personal Branding',
                    'Literasi Digital', 'Pengembangan Media', 'Komunikasi Pendidikan',
                    'Pengelolaan Kegiatan'
                  ].map((skill, i) => (
                    <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-gray-50 hover:bg-primary-50 hover:text-primary-700 transition-colors group">
                      <svg className="w-4 h-4 text-accent-500 group-hover:text-primary-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      <span className="text-sm font-medium text-gray-700 group-hover:text-primary-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">Misi</h3>
                <div className="space-y-3">
                  {[
                    'Menciptakan pembelajaran yang menyenangkan.',
                    'Mengembangkan kemampuan komunikasi siswa.',
                    'Memanfaatkan teknologi dalam proses belajar.',
                    'Menjadi teladan dalam literasi digital.',
                    'Berbagi praktik baik pendidikan kepada masyarakat.',
                  ].map((misi, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white shadow-sm border border-gray-100">
                      <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-gray-700 text-sm leading-relaxed">{misi}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ==================== SKILLS SECTION ====================
function SkillsSection() {
  const skills = [
    {
      title: 'Public Speaking',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>
      ),
      items: ['MC Acara Sekolah', 'Moderator Seminar', 'Presentasi Pendidikan', 'Workshop & Pelatihan', 'Pembinaan Siswa'],
      gradient: 'from-blue-500 to-cyan-400',
      bg: 'from-blue-50 to-cyan-50',
    },
    {
      title: 'Pembelajaran Kreatif',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
      ),
      items: ['Interaktif', 'Menyenangkan', 'Berpusat pada Siswa', 'Berbasis Proyek', 'Teknologi Digital'],
      gradient: 'from-amber-500 to-orange-400',
      bg: 'from-amber-50 to-orange-50',
    },
    {
      title: 'Digital Marketing',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
      ),
      items: ['Social Media Content', 'Branding', 'Canva Design', 'Video Content', 'Copywriting'],
      gradient: 'from-purple-500 to-pink-400',
      bg: 'from-purple-50 to-pink-50',
    },
    {
      title: 'Presentasi Profesional',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
      ),
      items: ['Slide Presentasi Menarik', 'Media Interaktif', 'Presentasi Seminar', 'Presentasi Pendidikan'],
      gradient: 'from-emerald-500 to-teal-400',
      bg: 'from-emerald-50 to-teal-50',
    },
  ];

  return (
    <section id="keahlian" className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle, #0ea5e9 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Keahlian Profesional"
            title="Bidang Keahlian"
            subtitle="Kompetensi yang terus dikembangkan untuk memberikan dampak terbaik dalam dunia pendidikan."
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <AnimatedSection key={i} animation="scaleIn" className={`delay-${(i + 1) * 100}`}>
              <div className="skill-card h-full bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 hover:border-transparent transition-all duration-500 group">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${skill.gradient} flex items-center justify-center text-white mb-5 skill-icon transition-transform duration-300`}>
                  {skill.icon}
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-4">{skill.title}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-3.5 h-3.5 text-accent-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== EXPERIENCE SECTION ====================
function ExperienceSection() {
  const experiences = [
    {
      title: 'Aktivitas Pendidikan',
      color: 'primary',
      items: [
        'Guru Kelas Sekolah Dasar',
        'Pembimbing Proyek Siswa',
        'Pengembang Media Pembelajaran',
        'Narasumber Kegiatan Sekolah',
        'Pendamping Literasi Digital',
      ],
    },
    {
      title: 'Aktivitas Profesional',
      color: 'accent',
      items: [
        'Trainer Public Speaking Dasar',
        'Praktisi Presentasi Edukatif',
        'Pengembang Konten Pendidikan',
        'Mentor Personal Branding Guru',
      ],
    },
  ];

  return (
    <section id="pengalaman" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Pengalaman & Aktivitas"
            title="Perjalanan Karier"
            subtitle="Berbagai aktivitas pendidikan dan profesional yang telah dijalani untuk mengembangkan kompetensi dan berkontribusi pada dunia pendidikan."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {experiences.map((exp, i) => (
            <AnimatedSection key={i} animation={i === 0 ? 'slideLeft' : 'slideRight'}>
              <div className="relative">
                <div className={`absolute -left-3 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b ${exp.color === 'primary' ? 'from-primary-400 to-primary-600' : 'from-accent-400 to-accent-600'}`} />
                <h3 className={`font-serif text-2xl font-bold mb-6 ${exp.color === 'primary' ? 'text-primary-700' : 'text-accent-700'}`}>
                  {exp.title}
                </h3>
                <div className="space-y-4">
                  {exp.items.map((item, j) => (
                    <div key={j} className="group flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-gray-100">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 ${exp.color === 'primary' ? 'bg-primary-100 text-primary-600' : 'bg-accent-100 text-accent-600'}`}>
                        <span className="font-bold text-sm">{j + 1}</span>
                      </div>
                      <span className="font-medium text-gray-700 group-hover:text-gray-900">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== PORTFOLIO SECTION ====================
function PortfolioSection() {
  const portfolios = [
    {
      title: 'Kegiatan Mengajar',
      desc: 'Dokumentasi proses pembelajaran inovatif di kelas yang melibatkan siswa secara aktif melalui berbagai metode kreatif.',
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
        </svg>
      ),
    },
    {
      title: 'Seminar dan Workshop',
      desc: 'Menjadi narasumber, moderator, maupun peserta dalam kegiatan pengembangan kompetensi guru dan pendidikan.',
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
        </svg>
      ),
    },
    {
      title: 'Karya Digital',
      desc: 'Video Edukasi, Presentasi Pembelajaran, Poster Edukasi, Media Pembelajaran Interaktif, Website Portofolio Pendidikan.',
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 18.75h13.5a1.5 1.5 0 0 0 1.5-1.5V6.75a1.5 1.5 0 0 0-1.5-1.5H5.25A1.5 1.5 0 0 0 3.75 6.75v10.5a1.5 1.5 0 0 0 1.5 1.5Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 14.25 5.156-5.156c.328-.329.887-.329 1.215 0l3.656 3.656c.329.328.887.328 1.215 0l5.156-5.156" />
        </svg>
      ),
    },
    {
      title: 'Prestasi & Penghargaan',
      desc: 'Sertifikat Pelatihan, Piagam Penghargaan, Prestasi Akademik, Prestasi Profesional.',
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 9.75a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 9.75 2.25 2.25 4.5-4.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 13.5v4.5m-3.75 0h7.5" />
        </svg>
      ),
    },
  ];

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-accent-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Portofolio"
            title="Karya & Dokumentasi"
           subtitle="Kumpulan kegiatan, karya, dan pencapaian yang telah diraih dalam perjalanan karier pendidikan."
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolios.map((item, i) => (
            <AnimatedSection key={i} animation="scaleIn" className={`delay-${(i + 1) * 100}`}>
              <div className="portfolio-card group h-full rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 bg-white border border-gray-100">
                <div className="h-48 bg-white flex items-center justify-center relative overflow-hidden border-b border-gray-100">
                  <div className="text-slate-400 group-hover:text-slate-600 group-hover:scale-110 transition-all duration-500 transform">
                    {item.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-primary-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== VIDEO SECTION ====================
function VideoSection() {
  return (
    <section id="video" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-warm-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Video"
            title="Kegiatan & Dokumentasi"
            subtitle="Sekilas aktivitas, seminar, dan pengalaman pendidikan dalam video."
          />
        </AnimatedSection>

        <AnimatedSection animation="scaleIn">
          <div className="max-w-2xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white bg-black group">
              {/* Decorative glow */}
              <div className="absolute -inset-1 bg-gradient-to-br from-primary-500 via-accent-500 to-warm-500 rounded-3xl blur-lg opacity-30 group-hover:opacity-60 transition-opacity duration-500 -z-10" />

              {/* YouTube Shorts embed with autoplay */}
              <div className="relative" style={{ aspectRatio: '9 / 16' }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/iLPPIUKqk94?autoplay=1&mute=1&loop=1&playlist=iLPPIUKqk94&rel=0&modestbranding=1"
                  title="Video Kegiatan Agustus Mei"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="text-center mt-6">
              <a
                href="https://www.youtube.com/shorts/iLPPIUKqk94"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 transition-colors font-medium"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                Tonton di YouTube
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ==================== PHILOSOPHY SECTION ====================
function PhilosophySection() {
  return (
    <section id="filosofi" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-800 via-primary-900 to-accent-900" />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute top-10 right-10 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold tracking-widest uppercase mb-8">
            Filosofi Mengajar
          </span>

          <div className="relative">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-9xl font-serif text-white/5 leading-none">"</div>
            <blockquote className="relative font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-medium leading-relaxed mb-8">
              Saya percaya bahwa setiap anak memiliki potensi luar biasa yang menunggu untuk ditemukan. Tugas seorang guru bukan hanya mengajar, tetapi membantu setiap anak menemukan <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-300 to-warm-500">kepercayaan diri</span>, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-accent-300">karakter</span>, dan <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-300 to-accent-300">masa depannya</span>.
            </blockquote>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-white/30" />
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30">
              <img
                src="https://www.image2url.com/r2/default/images/1780710533234-2c1541be-8490-4689-a919-78da9f4d6b4c.png"
                alt="Agustus Mei"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const el = e.target as HTMLImageElement;
                  el.style.display = 'none';
                  const parent = el.parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white font-bold text-sm">AM</div>';
                  }
                }}
              />
            </div>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-white/30" />
          </div>
          <p className="text-white/60 mt-3 font-medium">Agustus Mei, S.Pd.</p>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ==================== ARTICLES SECTION ====================
function ArticlesSection() {
  const articles = [
    { title: 'Pendidikan', icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" /></svg>) },
    { title: 'Literasi Digital', icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" /></svg>) },
    { title: 'Public Speaking untuk Siswa', icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" /></svg>) },
    { title: 'Teknologi dalam Pembelajaran', icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>) },
    { title: 'Pengembangan Karakter Anak', icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>) },
    { title: 'Personal Branding Guru', icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" /></svg>) },
    { title: 'Tips Presentasi Efektif', icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>) },
    { title: 'Inovasi Pendidikan', icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" /></svg>) },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Artikel & Insight"
            title="Topik Pembahasan"
            subtitle="Website ini juga menjadi media berbagi berbagai tulisan dan pemikiran tentang dunia pendidikan dan pengembangan diri."
          />
        </AnimatedSection>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {articles.map((article, i) => (
            <AnimatedSection key={i} animation="scaleIn" className={`delay-${(i + 1) * 50}`}>
              <div className="group cursor-pointer p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg border border-transparent hover:border-gray-100 transition-all duration-300 text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center mx-auto mb-4 text-white shadow-md shadow-slate-300/50 transform group-hover:scale-110 group-hover:rotate-3 group-hover:from-slate-500 group-hover:to-slate-700 group-hover:shadow-lg group-hover:shadow-slate-400/50 transition-all duration-300">
                  {article.icon}
                </div>
                <h4 className="font-semibold text-gray-800 text-sm group-hover:text-primary-700 transition-colors">
                  {article.title}
                </h4>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== TESTIMONIALS SECTION ====================
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Rekan Guru',
      text: 'Agustus Mei merupakan sosok guru yang kreatif, inovatif, dan mampu memanfaatkan teknologi untuk meningkatkan kualitas pembelajaran.',
      icon: '👨‍🏫',
      gradient: 'from-primary-500 to-blue-600',
    },
    {
      name: 'Orang Tua Siswa',
      text: 'Pembelajaran yang diberikan sangat menarik sehingga anak lebih semangat belajar setiap hari.',
      icon: '👩‍👧',
      gradient: 'from-accent-500 to-purple-600',
    },
    {
      name: 'Siswa',
      text: 'Belajar bersama Pak Agustus selalu menyenangkan dan mudah dipahami.',
      icon: '👦',
      gradient: 'from-warm-500 to-orange-600',
    },
  ];

  return (
    <section id="testimoni" className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary-100 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Testimoni"
            title="Apa Kata Mereka"
            subtitle="Kesan dan pesan dari berbagai pihak yang telah merasakan dampak positif dari pendekatan pembelajaran yang diterapkan."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <AnimatedSection key={i} animation="scaleIn" className={`delay-${(i + 1) * 150}`}>
              <div className="testimonial-card relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 group">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform`}>
                  {t.icon}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center`}>
                    <span className="text-white font-bold text-sm">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map(s => (
                        <svg key={s} className="w-3.5 h-3.5 text-warm-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== MOTTO SECTION ====================
function MottoSection() {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-warm-500 via-amber-500 to-orange-500" />
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <span className="inline-block text-5xl mb-4">✨</span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
            Motto Hidup
          </h2>
          <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-white/90 font-medium italic">
            "Menginspirasi Melalui Pendidikan, Berkarya Melalui Teknologi."
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ==================== CTA SECTION ====================
function CTASection() {
  const collaborations = [
    'Seminar Pendidikan',
    'Workshop Guru',
    'Pelatihan Public Speaking',
    'Literasi Digital',
    'Pengembangan Media Pembelajaran',
    'Kolaborasi Pendidikan',
    'Kegiatan Sekolah dan Komunitas',
  ];

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-warm-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-6">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              Siap Berkolaborasi?
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Mari <span className="text-gradient">Berkolaborasi</span>
            </h2>
            <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto">
              Saya terbuka untuk berbagai kesempatan kolaborasi dalam rangka memajukan pendidikan Indonesia.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {collaborations.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors group text-left">
                  <svg className="w-5 h-5 text-accent-500 group-hover:text-primary-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  <span className="text-gray-700 group-hover:text-primary-700 font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-gray-500 italic">
              Mari bersama menciptakan pendidikan yang lebih inspiratif, kreatif, dan berdampak.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ==================== CONTACT SECTION ====================
function ContactSection() {
  const contacts = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
      ),
      label: 'Email',
      value: 'hello@agustusmei.com',
      href: 'mailto:hello@agustusmei.com',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
      ),
      label: 'Instagram',
      value: '@agustusmei_001',
      href: 'https://instagram.com/agustusmei_001',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
      ),
      label: 'WhatsApp',
      value: '088122334455',
      href: 'https://wa.me/6288122334455',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
      ),
      label: 'Lokasi',
      value: 'Indonesia',
      href: '#',
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <section id="kontak" className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Hubungi Saya"
            title="Mari Terhubung"
            subtitle="Mari terhubung dan berkolaborasi untuk kemajuan pendidikan Indonesia."
          />
        </AnimatedSection>

        <div className="max-w-3xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-6">
            {contacts.map((contact, i) => (
              <AnimatedSection key={i} animation="scaleIn" className={`delay-${(i + 1) * 100}`}>
                <a
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-6 rounded-2xl bg-white shadow-sm hover:shadow-lg border border-gray-100 hover:border-transparent transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${contact.color} flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    {contact.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{contact.label}</p>
                    <p className="font-bold text-gray-900 group-hover:text-primary-700 transition-colors">{contact.value}</p>
                  </div>
                </a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== FOOTER ====================
function Footer() {
  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <a href="#beranda" className="font-serif font-bold text-2xl text-white mb-4 inline-block">
              Agustus Mei<span className="text-warm-400">.</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Guru SD | Edukator Digital | Public Speaker | Praktisi Pembelajaran Kreatif
            </p>
            <p className="text-gray-500 text-sm italic">
              "Mendidik dengan hati, menginspirasi dengan karya, dan bertumbuh bersama teknologi."
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Navigasi</h4>
            <ul className="space-y-2">
              {['Beranda', 'Tentang', 'Keahlian', 'Pengalaman', 'Portofolio', 'Video', 'Filosofi', 'Testimoni', 'Kontak'].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-warm-400 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Kontak Cepat</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-warm-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                hello@agustusmei.com
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-warm-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                @agustusmei_001
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-warm-400" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                088122334455
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-warm-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Indonesia
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Agustus Mei, S.Pd. — All rights reserved.
          </p>
          <p className="text-gray-500 text-sm italic">
            "Menginspirasi Melalui Pendidikan, Berkarya Melalui Teknologi."
          </p>
        </div>
      </div>
    </footer>
  );
}

// ==================== SCROLL TO TOP BUTTON ====================
function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center animate-fade-in"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
    </button>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <PortfolioSection />
      <VideoSection />
      <PhilosophySection />
      <ArticlesSection />
      <TestimonialsSection />
      <MottoSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
