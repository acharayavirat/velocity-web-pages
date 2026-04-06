import { motion } from 'motion/react';
import ThreeScene from '../components/ThreeScene';
import TiltCard from '../components/TiltCard';
import { Code2, Layers, MonitorSmartphone, Rocket, ExternalLink, Mail, User, MessageSquare, Send } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: "easeOut" as const }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-100px" },
  transition: { staggerChildren: 0.2 }
};

export default function Home() {
  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <ThreeScene />
        
        <div className="container mx-auto px-6 relative z-10 text-center mt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 backdrop-blur-md text-fuchsia-300 text-sm font-medium tracking-wide"
          >
            VELOCITY WEBPAGE BY ACHARAYA VIRAT
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 leading-tight"
          >
            We Build <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-400">
              Next-Gen 3D Websites
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
          >
            Elevate your brand with immersive, interactive, and futuristic web experiences that captivate your audience instantly.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(217,70,239,0.5)] transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              Hire Me
            </a>
            <a 
              href="#portfolio" 
              className="px-8 py-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-white font-bold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              View Work
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-fuchsia-500 to-transparent animate-pulse"></div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 relative z-10 bg-black">
        <div className="container mx-auto px-6">
          <motion.div {...fadeIn} className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
              About <span className="text-fuchsia-500">Velocity</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  Hi, I'm <strong className="text-white">Acharaya Virat</strong>, the creative developer behind Velocity Webpage. I specialize in bridging the gap between design and engineering to create premium web experiences.
                </p>
                <p>
                  My focus is on 3D web development, utilizing technologies like Three.js, WebGL, and modern frontend frameworks to build websites that aren't just viewed, but experienced.
                </p>
              </div>
              
              <div className="space-y-6">
                {[
                  { name: 'Frontend Development', level: 95 },
                  { name: 'Three.js / WebGL', level: 85 },
                  { name: 'UI/UX Design', level: 90 },
                  { name: 'Performance Optimization', level: 80 }
                ].map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>{skill.name}</span>
                      <span className="text-fuchsia-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.2 * index, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 relative z-10 bg-zinc-950">
        <div className="container mx-auto px-6">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our <span className="text-cyan-400">Services</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Comprehensive digital solutions designed to elevate your brand's online presence.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: <Code2 className="w-8 h-8" />, title: 'Web Development', desc: 'Custom, high-performance websites built with modern frameworks.' },
              { icon: <Layers className="w-8 h-8" />, title: '3D Design', desc: 'Immersive 3D experiences and interactive elements using WebGL.' },
              { icon: <MonitorSmartphone className="w-8 h-8" />, title: 'UI/UX Design', desc: 'Intuitive, beautiful interfaces focused on user engagement.' },
              { icon: <Rocket className="w-8 h-8" />, title: 'Landing Pages', desc: 'High-converting, visually stunning promotional pages.' }
            ].map((service, index) => (
              <motion.div key={index} variants={fadeIn}>
                <TiltCard className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors h-full group">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-cyan-400/20 flex items-center justify-center text-fuchsia-400 group-hover:text-cyan-300 mb-6 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="py-24 relative z-10 bg-black">
        <div className="container mx-auto px-6">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-fuchsia-500">Work</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">A selection of our finest 3D and interactive web projects.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Cyberpunk E-Commerce', category: '3D Web App', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop' },
              { title: 'Abstract Agency', category: 'Portfolio', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop' },
              { title: 'Neon Dashboard', category: 'UI/UX', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop' },
              { title: 'Metaverse Landing', category: 'Web3', image: 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=1000&auto=format&fit=crop' }
            ].map((project, index) => (
              <motion.div 
                key={index}
                {...fadeIn}
                className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-20 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-cyan-400 text-sm font-medium mb-2">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white flex items-center justify-between">
                    {project.title}
                    <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 relative z-10 bg-zinc-950">
        <div className="container mx-auto px-6">
          <motion.div {...fadeIn} className="max-w-5xl mx-auto bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl">
            <div className="grid md:grid-cols-2">
              <div className="p-12 bg-gradient-to-br from-fuchsia-900/40 to-black/40">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's build something <span className="text-cyan-400">extraordinary.</span></h2>
                <p className="text-gray-400 mb-12">Ready to take your digital presence to the next dimension? Reach out and let's discuss your project.</p>
                
                <div className="space-y-6">
                  <a href="mailto:acharayavirat@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-fuchsia-500/20 group-hover:text-fuchsia-400 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">acharayavirat@gmail.com</p>
                    </div>
                  </a>
                  
                  <a href="https://www.instagram.com/velocitywebpage" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-pink-500/20 group-hover:text-pink-400 transition-colors">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Instagram</p>
                      <p className="font-medium">@velocitywebpage</p>
                    </div>
                  </a>
                </div>
              </div>
              
              <div className="p-12">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                      <User className="w-4 h-4" /> Name
                    </label>
                    <input 
                      type="text" 
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-fuchsia-500 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                      <Mail className="w-4 h-4" /> Email
                    </label>
                    <input 
                      type="email" 
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-fuchsia-500 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" /> Message
                    </label>
                    <textarea 
                      rows={4}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-fuchsia-500 transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </div>
                  
                  <button className="w-full py-4 rounded-xl bg-white text-black font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors">
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
