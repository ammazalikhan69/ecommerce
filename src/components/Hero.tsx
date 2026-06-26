import { useEffect, useRef, useState, MouseEvent as ReactMouseEvent } from "react";
import { FaWhatsapp, FaArrowRight, FaAmazon, FaChartLine } from "react-icons/fa";
import { SiWalmart, SiTiktok, SiEbay } from "react-icons/si";
import { motion } from "framer-motion";
import gsap from "gsap";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 5500 },
  { name: 'Mar', value: 4800 },
  { name: 'Apr', value: 8000 },
  { name: 'May', value: 12000 },
  { name: 'Jun', value: 15000 },
];

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (titleRef.current) {
        const words = titleRef.current.innerText.split(" ");
        titleRef.current.innerHTML = "";
        words.forEach((word) => {
          const wrapper = document.createElement("span");
          wrapper.className = "overflow-hidden inline-block mr-[0.25em]";
          
          const span = document.createElement("span");
          span.innerText = word;
          span.className = "inline-block translate-y-full";
          wrapper.appendChild(span);
          
          titleRef.current?.appendChild(wrapper);
        });

        const spans = titleRef.current.querySelectorAll("span > span");
        gsap.to(spans, {
          y: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: "power3.out",
          delay: 0.2,
        });
      }

      if (mockupRef.current) {
        gsap.fromTo(mockupRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.8 }
        );
      }
    }
  }, []);

  const rafRef = useRef<number | null>(null);
  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!mockupRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (rafRef.current) return; // throttle: skip if a frame is already pending
    const { clientX, clientY } = e;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      if (!mockupRef.current) return;
      const xPos = (clientX / window.innerWidth - 0.5) * 12;
      const yPos = (clientY / window.innerHeight - 0.5) * 12;
      gsap.to(mockupRef.current, { x: xPos, y: yPos, duration: 0.6, ease: "power2.out", overwrite: "auto" });
    });
  };

  const createRipple = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    const button = e.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    const rect = button.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) ripple.remove();
    button.appendChild(circle);
  };

  return (
    <section 
      id="home" 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-24 pb-12 md:pt-32 md:pb-20 flex items-center overflow-hidden"
    >
      {/* Background — static, no continuous animations */}
      <div className="mesh-gradient absolute inset-0 -z-10" />
      <div className="absolute top-1/4 left-[10%] w-96 h-96 bg-primary/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-[10%] w-96 h-96 bg-accent/12 rounded-full blur-3xl -z-10" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-[0.05] -z-10" />

      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary"
            >
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 shadow-[0_0_8px_rgba(3,68,169,0.8)]"></span>
              $110M+ Revenue Generated · eCommerce Agency
            </motion.div>
            
            <h1 ref={titleRef} className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
              Scale Your Amazon, Walmart, TikTok & eBay Business Like Never Before
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-base md:text-xl text-muted-foreground leading-relaxed max-w-[90vw] md:max-w-none"
            >
              We've helped 500+ brands generate over $110M in revenue. Professional Account Management, PPC Campaigns, Brand Approvals & 3PL Solutions — everything you need to hit 6–7 figures. 🚀
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4"
            >
              <a
                href="https://wa.me/923173997115"
                target="_blank"
                rel="noopener noreferrer"
                onClick={createRipple}
                className="shimmer-btn relative overflow-hidden inline-flex h-12 md:h-14 items-center justify-center rounded-full bg-primary px-8 text-sm md:text-base font-medium text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:scale-[1.02] group"
              >
                Start on WhatsApp
                <FaArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/923173997115"
                target="_blank"
                rel="noopener noreferrer"
                onClick={createRipple}
                className="relative overflow-hidden inline-flex h-12 md:h-14 items-center justify-center rounded-full border-2 border-primary bg-transparent px-8 text-sm md:text-base font-medium text-primary shadow-sm transition-all hover:bg-primary/5 hover:scale-[1.02]"
              >
                Book Free Consultation
              </a>
            </motion.div>
          </div>

          {/* Abstract Dashboard Mockup — only rendered on desktop to avoid Recharts 0-dimension warning */}
          {isDesktop && <div ref={mockupRef} className="relative mx-auto w-full max-w-[600px] perspective-1000">
            <div className="glass-card rounded-2xl p-6 shadow-2xl bg-white/60 dark:bg-zinc-900/60 border border-white/40 dark:border-zinc-800/40 transform rotate-y-[-5deg] rotate-x-[5deg]">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-sm font-medium text-muted-foreground flex items-center">
                  Store Analytics
                  <span className="ml-2 w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>
              </div>

              {/* Top Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-background rounded-xl p-4 border border-border shadow-sm">
                  <div className="text-sm text-muted-foreground mb-1">Total Revenue</div>
                  <div className="text-2xl font-bold text-foreground">$124,500</div>
                  <div className="text-xs text-green-500 mt-1 flex items-center">
                    <FaArrowRight className="inline -rotate-45 mr-1" /> +24% this month
                  </div>
                </div>
                <div className="bg-background rounded-xl p-4 border border-border shadow-sm">
                  <div className="text-sm text-muted-foreground mb-1">Active Orders</div>
                  <div className="text-2xl font-bold text-foreground">1,284</div>
                  <div className="text-xs text-green-500 mt-1 flex items-center">
                    <FaArrowRight className="inline -rotate-45 mr-1" /> +12% this month
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="bg-background rounded-xl p-4 border border-border shadow-sm h-64 mb-6">
                <ResponsiveContainer width="100%" height="100%" minHeight={1}>
                  <LineChart data={data}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(val) => `$${val / 1000}k`} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Marketplaces */}
              <div className="flex justify-between items-center bg-background rounded-xl p-4 border border-border shadow-sm">
                <div className="flex space-x-6 text-2xl text-muted-foreground">
                  <div className="relative group">
                    <FaAmazon className="hover:text-[#FF9900] transition-colors" />
                    <span className="absolute -top-3 -right-3 text-xs">🇺🇸</span>
                  </div>
                  <SiWalmart className="hover:text-[#0071CE] transition-colors" />
                  <SiTiktok className="hover:text-black dark:hover:text-white transition-colors" />
                  <SiEbay className="hover:text-[#E53238] transition-colors" />
                </div>
                <div className="text-sm font-medium text-primary">Connected & Active</div>
              </div>
            </div>
            
            {/* Floating decoration cards */}
            <div className="absolute -right-8 -top-8 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xl border border-border hidden md:flex items-center space-x-3 z-10 float-y">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600">
                <FaArrowRight className="-rotate-45" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">ROI Target</div>
                <div className="font-bold text-sm">Exceeded by 15%</div>
              </div>
            </div>

            <div className="absolute -left-12 top-1/4 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xl border border-border hidden md:flex items-center space-x-3 z-10 float-y" style={{ animationDelay: "1s" }}>
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <div>
                <div className="text-xs text-muted-foreground">New Order</div>
                <div className="font-bold text-sm">$1,240</div>
              </div>
            </div>

            <div className="absolute -left-4 -bottom-6 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-xl border border-border hidden md:flex items-center space-x-3 z-10 float-y" style={{ animationDelay: "2s" }}>
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                <FaChartLine />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">PPC ROAS</div>
                <div className="font-bold text-sm">4.2x</div>
              </div>
            </div>
          </div>}

          {/* Compact Mobile Hero Card */}
          <div className="block md:hidden mt-8 max-w-sm mx-auto w-full z-10">
            <div className="rounded-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-border shadow-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm font-medium text-muted-foreground flex items-center">
                  Store Analytics
                  <span className="ml-2 w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-background rounded-xl p-3 border border-border">
                  <div className="text-xs text-muted-foreground mb-1">Total Revenue</div>
                  <div className="text-xl font-bold text-foreground">$124,500</div>
                  <div className="text-[10px] text-green-500 mt-1 flex items-center">
                    <FaArrowRight className="inline -rotate-45 mr-1" /> +24%
                  </div>
                </div>
                <div className="bg-background rounded-xl p-3 border border-border">
                  <div className="text-xs text-muted-foreground mb-1">Active Orders</div>
                  <div className="text-xl font-bold text-foreground">1,284</div>
                  <div className="text-[10px] text-green-500 mt-1 flex items-center">
                    <FaArrowRight className="inline -rotate-45 mr-1" /> +12%
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center bg-background rounded-xl p-3 border border-border">
                <div className="flex space-x-4 text-xl text-muted-foreground">
                  <FaAmazon className="text-[#FF9900]" />
                  <SiWalmart className="text-[#0071CE]" />
                  <SiTiktok className="text-black dark:text-white" />
                  <SiEbay className="text-[#E53238]" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
