import { SiWalmart, SiTiktok, SiEbay } from "react-icons/si";
import { FaAmazon } from "react-icons/fa";

export default function TrustStrip() {
  const partners = [
    { name: "Amazon", icon: <FaAmazon className="w-8 h-8" /> },
    { name: "Walmart", icon: <SiWalmart className="w-8 h-8" /> },
    { name: "TikTok Shop", icon: <SiTiktok className="w-8 h-8" /> },
    { name: "eBay", icon: <SiEbay className="w-8 h-8" /> },
    { name: "Noon", icon: <span className="font-bold text-xl tracking-tighter">noon</span> },
    { name: "FBA", icon: <span className="font-bold text-xl">FBA</span> },
    { name: "FBM", icon: <span className="font-bold text-xl">FBM</span> },
    { name: "PPC", icon: <span className="font-bold text-xl">PPC</span> },
    { name: "Brand Registry", icon: <span className="font-bold text-xl">Brand Registry</span> },
    { name: "Warehouse", icon: <span className="font-bold text-xl">3PL</span> },
  ];

  return (
    <div className="py-6 md:py-8 bg-background border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 mb-4 text-center">
        <p className="text-xs md:text-sm font-medium text-muted-foreground uppercase tracking-wider">Trusted across global marketplaces</p>
      </div>
      <div className="relative flex w-full">
        {/* Gradient fades for edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        
        <div className="infinite-marquee py-2 flex items-center">
          {/* Double the array for seamless infinite scroll */}
          {[...partners, ...partners].map((partner, i) => (
            <div 
              key={i} 
              className="flex items-center mx-5 md:mx-8 text-foreground/60 hover:text-foreground transition-colors"
            >
              <div className="text-xl md:text-3xl flex items-center justify-center [&>svg]:w-6 [&>svg]:h-6 md:[&>svg]:w-8 md:[&>svg]:h-8">
                {partner.icon}
              </div>
              <span className="ml-2 md:ml-3 font-semibold text-xs md:text-lg whitespace-nowrap">{partner.name}</span>
              <span className="ml-5 md:ml-8 text-primary/30">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
