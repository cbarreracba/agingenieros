import React from 'react';
import { motion } from 'framer-motion';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';

export interface PartnerCV {
  name: string;
  title: string;
  role: string;
  contact: string;
  description: string;
  education: string[];
  authority: string;
  image: string;
  avatar?: string;
}

interface PartnerCVBoxProps {
  partner: PartnerCV;
  index: number;
  onNavigate: (view: string) => void;
  onPartnerCVSelect?: (partnerId: string) => void;
}

const PartnerCVBox: React.FC<PartnerCVBoxProps> = ({ partner, index, onNavigate, onPartnerCVSelect }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="group p-8 md:p-12 bg-[#081e30] border border-white/5 rounded-3xl transition-all duration-700 hover:border-accent/40 shadow-xl relative overflow-hidden"
    >
      <div className="flex flex-col md:flex-row gap-8 items-start mb-10 relative z-10">
        <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-accent/50 transition-all duration-500 flex-shrink-0 grayscale group-hover:grayscale-0">
          <img src={partner.avatar || partner.image} alt={partner.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight group-hover:text-accent transition-colors">{partner.name}</h3>
          <p className="text-accent font-mono text-[12px] font-bold uppercase tracking-[0.2em] mb-2">{partner.role}</p>
          <p className="text-gray-400 text-[12px] uppercase tracking-tighter mb-4">{partner.title}</p>

          <div className="flex flex-wrap gap-2">
            <a
              href={getHrefForView('contact')}
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  onNavigate('contact');
                }
              }}
              className="btn btn-tertiary btn-sm group/btn"
            >
                <span aria-hidden="true" className="material-symbols-outlined text-sm">mail</span>
                Contactar
            </a>
            <a
              href={getHrefForView('cv', partner.name.toLowerCase().includes('ariel') ? 'ariel' : 'gabriel')}
              onClick={(e) => {
                if (onPartnerCVSelect && isPlainLeftClick(e)) {
                  e.preventDefault();
                  const id = partner.name.toLowerCase().includes('ariel') ? 'ariel' : 'gabriel';
                  onPartnerCVSelect(id);
                }
              }}
              className="btn btn-text group"
            >
                <span aria-hidden="true" className="material-symbols-outlined text-sm">description</span>
                Ver CV Profesional
            </a>
          </div>
        </div>
      </div>

      <div className="space-y-8 relative z-10">
        <p className="text-gray-300 font-light leading-relaxed">
          {partner.description}
        </p>

        <div>
          <p className="text-[12px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <span aria-hidden="true" className="material-symbols-outlined text-[12px]">school</span> Formación Clave
          </p>
          <ul className="space-y-3 border-l-2 border-accent/20 pl-4">
             {partner.education.map((edu, j) => (
               <li key={j} className="text-xs text-gray-400 font-light leading-snug">
                  {edu}
               </li>
             ))}
          </ul>
        </div>

        <div className="bg-accent/5 border border-accent/20 p-5 rounded-2xl relative group-hover:bg-accent/10 transition-colors">
            <span aria-hidden="true" className="material-symbols-outlined absolute top-4 right-4 text-accent/20 text-3xl">format_quote</span>
            <p className="text-accent text-xs italic font-medium leading-relaxed max-w-[90%]">
               {partner.authority}
            </p>
        </div>
      </div>
    </motion.div>
  );
};

export default PartnerCVBox;
