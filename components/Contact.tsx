import React, { useState, useEffect, useRef } from 'react';
import { track } from '../utils/analytics';
import { getBasePath } from './projectData';

interface ContactProps {
  isSection?: boolean;
}

const Contact: React.FC<ContactProps> = ({ isSection = false }) => {
  const [isVisible, setIsVisible] = useState(!isSection);
  const sectionRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });
  const [errors, setErrors] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (!isSection) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.02 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const SubHeading = isSection ? 'h3' : 'h2';

  return () => observer.disconnect();
  }, []);

  const validate = () => {
    let isValid = true;
    const newErrors = { nombre: '', email: '', mensaje: '' };

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio.';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio.';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El formato del email no es válido.';
      isValid = false;
    }

    if (!formData.mensaje.trim()) {
      newErrors.mensaje = 'El detalle del proyecto es obligatorio.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(`${getBasePath()}/send_mail.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data && data.success) {
        setIsSubmitting(false);
        setShowSuccess(true);
        track('generate_lead', { form: 'relevamiento_tecnico', metodo: 'formulario_web' });
        setFormData({ nombre: '', email: '', mensaje: '' });
        
        setTimeout(() => setShowSuccess(false), 5000);
      } else {
        const errorMessage = data && data.error ? data.error : 'Hubo un problema de conexión con el servidor.';
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      console.error('Error:', error);
      setIsSubmitting(false);
      setServerError(error.message || 'Hubo un problema al enviar el correo. Por favor intente más tarde o escriba directamente a info@agmas.com.ar');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const SubHeading = isSection ? 'h3' : 'h2';

  return (
    <section 
      id="contacto" 
      ref={sectionRef} 
      className={`relative z-30 transition-colors duration-1000 ${isSection ? 'py-32' : 'pt-44 pb-32 min-h-screen'} bg-[#050e17] overflow-hidden`}
    >
      {/* HUD Background Decor */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,_rgba(197,179,88,0.08)_0%,_transparent_50%)]"></div>
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}></div>
        {!isSection && (
          <div className="absolute top-44 right-20 text-[12px] font-mono text-accent/20 leading-loose flex flex-col items-end">
            <span>REF_COORD: -31.4167 / -64.1833</span>
            <span>SYS_READY: OK</span>
            <span>COMMS_EXT: ACTIVE</span>
          </div>
        )}
      </div>
      
      {/* Success Toast */}
      <div role="status" aria-live="polite" className={`fixed bottom-8 right-8 z-[60] bg-[#0a1929] border border-accent/50 text-white p-6 rounded-lg shadow-2xl flex items-start gap-4 max-w-sm transform transition-all duration-500 ${showSuccess ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="w-8 h-8 rounded-full bg-accent text-primary flex items-center justify-center flex-shrink-0">
          <span aria-hidden="true" className="material-symbols-outlined text-xl">check</span>
        </div>
        <div>
          <p className="font-bold text-accent mb-1">¡Mensaje Enviado!</p>
          <p className="text-sm text-gray-200">Hemos recibido su consulta técnica. Nos pondremos en contacto a la brevedad.</p>
        </div>
        <button type="button" aria-label="Cerrar notificación" onClick={() => setShowSuccess(false)} className="text-gray-400 hover:text-white transition-colors">
          <span aria-hidden="true" className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER SECTION (INTERNAL PAGE) */}
        {!isSection && (
          <div className={`mb-24 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-[2px] w-8 bg-accent shadow-[0_0_10px_rgba(197,179,88,0.5)]"></div>
              <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Canal de Consulta</span>
              <div className="h-[2px] w-8 bg-accent shadow-[0_0_10px_rgba(197,179,88,0.5)]"></div>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-none">
              Coordinar <span className="text-accent">una reunión</span>
            </h1>
            <div className="text-gray-400 text-xl font-light max-w-4xl leading-relaxed mx-auto space-y-6">
              <p>
                Si necesitás evaluar una obra, proyecto o instancia de revisión técnica, AG+ puede analizar el caso y definir una forma de intervención acorde al alcance y necesidades del trabajo.
              </p>
              <p>
                La primera instancia consiste en revisar el proyecto y comprender sus necesidades para orientar una propuesta de trabajo clara y técnicamente respaldada.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* LEFT COLUMN: CONTACT INFO */}
          <div className={`lg:col-span-5 space-y-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {isSection && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-[2px] w-8 bg-accent"></div>
                  <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Contacto</span>
                </div>
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-none uppercase">
                  Hablemos de tu <span className="text-accent">Proyecto</span>
                </h2>
                <div className="space-y-4 text-gray-400 text-lg font-light leading-relaxed max-w-xl">
                  <p>
                    Si necesitás evaluar una obra, proyecto o instancia de revisión técnica, AG+ puede analizar el caso y definir una forma de intervención acorde al alcance y necesidades del trabajo.
                  </p>
                  <p>
                    La primera instancia consiste en revisar el proyecto y comprender sus necesidades para orientar una propuesta de trabajo clara y técnicamente respaldada.
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-8 bg-white/[0.02] p-8 md:p-10 rounded-2xl border border-white/5 relative group">
              
              <div className="flex items-start gap-6 group/item">
                <div className="w-12 h-12 rounded-xl bg-accent/5 border border-accent/20 flex items-center justify-center text-accent group-hover/item:bg-accent group-hover/item:text-primary transition-all duration-500">
                    <span aria-hidden="true" className="material-symbols-outlined text-2xl">call</span>
                </div>
                <div>
                  <SubHeading className="text-white font-bold text-lg mb-1 tracking-tight">Ing. Ariel Bevilacqua</SubHeading>
                  <p className="text-accent text-sm font-mono opacity-80 mb-1">Gerenciamiento / Dirección</p>
                  <p className="text-gray-400 font-mono text-lg tracking-wider">11 2286-6129</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group/item">
                <div className="w-12 h-12 rounded-xl bg-accent/5 border border-accent/20 flex items-center justify-center text-accent group-hover/item:bg-accent group-hover/item:text-primary transition-all duration-500">
                    <span aria-hidden="true" className="material-symbols-outlined text-2xl">call</span>
                </div>
                <div>
                  <SubHeading className="text-white font-bold text-lg mb-1 tracking-tight">Ing. Gabriel Velásquez</SubHeading>
                  <p className="text-accent text-sm font-mono opacity-80 mb-1">Consultoría / Gestión Económica</p>
                  <p className="text-gray-400 font-mono text-lg tracking-wider">11 3235-3357</p>
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 flex items-start gap-6 group/item">
                <div className="w-12 h-12 rounded-xl bg-accent/5 border border-accent/20 flex items-center justify-center text-accent group-hover/item:bg-accent group-hover/item:text-primary transition-all duration-500">
                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">mail</span>
                </div>
                <div>
                  <SubHeading className="text-white font-bold text-lg mb-1 tracking-tight">Canal Directo</SubHeading>
                  <p className="text-gray-300 font-light leading-relaxed text-lg max-w-md group-hover/item:text-accent transition-colors">info@agmas.com.ar</p>
                </div>
              </div>
            </div>

            {!isSection && (
              <div className="p-8 border border-white/5 rounded-2xl bg-[#0a1929]/40 backdrop-blur-sm">
                <p className="text-accent text-[12px] font-mono tracking-[0.3em] uppercase font-bold mb-4">Ubicación Estratégica</p>
                <p className="text-white font-light text-lg">
                  Nuestra base operativa centralizada nos permite coordinar proyectos en todo el territorio con despliegue técnico inmediato.
                </p>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: FORM */}
          <div className={`lg:col-span-7 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative glass-form rounded-2xl p-8 md:p-12 border border-white/5 shadow-2xl">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl -z-10 group-hover:bg-accent/20 transition-all"></div>
              
              <SubHeading className="text-white font-bold uppercase tracking-[0.15em] text-lg mb-12 border-b border-white/10 pb-4">Formulario de Relevamiento Técnico</SubHeading>
              
              <form className="space-y-12" onSubmit={handleSubmit} noValidate>
                <div className="relative z-0 w-full group">
                  <input
                    id="nombre"
                    className={`block py-4 px-0 w-full text-lg text-white bg-transparent border-0 border-b ${errors.nombre ? 'border-red-500' : 'border-white/20'} appearance-none focus:outline-none focus:ring-0 focus:border-accent peer transition-colors`}
                    placeholder=" "
                    type="text"
                    name="nombre"
                    autoComplete="name"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.nombre}
                    aria-describedby={errors.nombre ? 'error-nombre' : undefined}
                    value={formData.nombre}
                    onChange={handleChange}
                  />
                  <div className={`absolute bottom-0 left-0 h-[1px] ${errors.nombre ? 'bg-red-500 w-full' : 'bg-accent w-0'} transition-all duration-300 group-focus-within:w-full`}></div>
                  <label
                    htmlFor="nombre"
                    className={`peer-focus:font-medium absolute text-sm ${errors.nombre ? 'text-red-500' : 'text-gray-400'} font-mono duration-300 transform -translate-y-8 scale-75 top-4 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-accent peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8 uppercase tracking-wider`}
                  >
                    Nombre completo
                  </label>
                  {errors.nombre && <span id="error-nombre" role="alert" className="text-red-500 text-[12px] mt-1 block font-mono uppercase">{errors.nombre}</span>}
                </div>
                
                <div className="relative z-0 w-full group">
                  <input
                    id="email"
                    className={`block py-4 px-0 w-full text-lg text-white bg-transparent border-0 border-b ${errors.email ? 'border-red-500' : 'border-white/20'} appearance-none focus:outline-none focus:ring-0 focus:border-accent peer transition-colors`}
                    placeholder=" "
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    value={formData.email}
                    onChange={handleChange}
                  />
                  <div className={`absolute bottom-0 left-0 h-[1px] ${errors.email ? 'bg-red-500 w-full' : 'bg-accent w-0'} transition-all duration-300 group-focus-within:w-full`}></div>
                  <label
                    htmlFor="email"
                    className={`peer-focus:font-medium absolute text-sm ${errors.email ? 'text-red-500' : 'text-gray-400'} font-mono duration-300 transform -translate-y-8 scale-75 top-4 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-accent peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8 uppercase tracking-wider`}
                  >
                    Email corporativo
                  </label>
                  {errors.email && <span id="error-email" role="alert" className="text-red-500 text-[12px] mt-1 block font-mono uppercase">{errors.email}</span>}
                </div>

                <div className="relative z-0 w-full group">
                  <textarea
                    name="mensaje"
                    id="mensaje"
                    rows={4}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.mensaje}
                    aria-describedby={errors.mensaje ? 'error-mensaje' : undefined}
                    className={`block py-4 px-0 w-full text-lg text-white bg-transparent border-0 border-b ${errors.mensaje ? 'border-red-500' : 'border-white/20'} appearance-none focus:outline-none focus:ring-0 focus:border-accent peer resize-none transition-colors`}
                    placeholder=" "
                    value={formData.mensaje}
                    onChange={handleChange}
                  ></textarea>
                  <div className={`absolute bottom-0 left-0 h-[1px] ${errors.mensaje ? 'bg-red-500 w-full' : 'bg-accent w-0'} transition-all duration-300 group-focus-within:w-full`}></div>
                  <label
                    htmlFor="mensaje"
                    className={`peer-focus:font-medium absolute text-sm ${errors.mensaje ? 'text-red-500' : 'text-gray-400'} font-mono duration-300 transform -translate-y-8 scale-75 top-4 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-accent peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8 uppercase tracking-wider`}
                  >
                    Detalle técnico del proyecto
                  </label>
                  {errors.mensaje && <span id="error-mensaje" role="alert" className="text-red-500 text-[12px] mt-1 block font-mono uppercase">{errors.mensaje}</span>}
                </div>

                {serverError && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded text-xs font-mono uppercase">
                        {serverError}
                    </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-block group"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {isSubmitting ? (
                      <>
                         <span className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin"></span>
                         PROCESANDO...
                      </>
                    ) : (
                      <>
                        Enviar solicitud técnica
                        <span aria-hidden="true" className="material-symbols-outlined text-lg transition-transform duration-700 ease-luxury group-hover:translate-x-2">
                          arrow_forward
                        </span>
                      </>
                    )}
                  </span>
                </button>

                {/* Aviso de tratamiento de datos - Ley 25.326 */}
                <p className="text-gray-400 text-[12px] font-mono leading-relaxed text-center">
                  Los datos que nos envíes se usan únicamente para responder tu
                  consulta técnica. No se comparten con terceros ni se utilizan
                  con fines publicitarios.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;