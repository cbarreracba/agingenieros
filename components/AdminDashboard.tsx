import React, { useState } from 'react';
import { Project } from './projectData';
import { 
  BarChart3, 
  History, 
  Activity, 
  Award, 
  Clock, 
  Eye, 
  EyeOff, 
  Plus, 
  ArrowUpRight,
  Search,
  GripVertical,
  Edit2,
  Copy,
  Trash2,
  LayoutGrid,
  List as ListIcon
} from 'lucide-react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

interface AdminDashboardProps {
  projects: Project[];
  onNewProject: () => void;
  onEditProject: (project: Project) => void;
  onDuplicateProject: (project: Project) => void;
  onDeleteProject: (project: Project) => void;
  onReorder: (result: DropResult) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  projects, 
  onNewProject, 
  onEditProject, 
  onDuplicateProject,
  onDeleteProject,
  onReorder
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'actualidad' | 'trayectoria' | 'hitos'>('all');

  const stats = {
    total: projects.length,
    actualidad: projects.filter(p => p.isActualidad).length,
    trayectoria: projects.filter(p => !p.isActualidad).length,
    hitos: projects.filter(p => p.isInstitutionalHito).length,
  };

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'actualidad') return matchesSearch && p.isActualidad;
    if (activeTab === 'trayectoria') return matchesSearch && !p.isActualidad;
    if (activeTab === 'hitos') return matchesSearch && p.isInstitutionalHito;
    return matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-luxury-enter">
      {/* Welcome & Global Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">Centro de Control <span className="text-accent">AGMAS</span></h2>
          <p className="text-gray-500 text-sm font-mono uppercase tracking-widest">Gestión de Autoridad Institucional e Ingeniería</p>
        </div>
        <button 
          onClick={onNewProject}
          className="flex items-center gap-3 px-8 py-4 bg-accent text-primary rounded-xl font-black text-sm hover:bg-white transition-all duration-500 shadow-2xl shadow-accent/20 active:scale-95 group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform duration-500" /> 
          CREAR UNIDAD_DATO
        </button>
      </div>

      {/* Stats HUD */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<BarChart3 className="text-accent" />} 
          label="Portfolio Total" 
          value={stats.total} 
          onClick={() => setActiveTab('all')}
          active={activeTab === 'all'}
        />
        <StatCard 
          icon={<Activity className="text-blue-400" />} 
          label="Actualidad" 
          value={stats.actualidad} 
          onClick={() => setActiveTab('actualidad')}
          active={activeTab === 'actualidad'}
        />
        <StatCard 
          icon={<History className="text-emerald-400" />} 
          label="Trayectoria" 
          value={stats.trayectoria} 
          onClick={() => setActiveTab('trayectoria')}
          active={activeTab === 'trayectoria'}
        />
        <StatCard 
          icon={<Award className="text-amber-400" />} 
          label="Hitos Master" 
          value={stats.hitos} 
          onClick={() => setActiveTab('hitos')}
          active={activeTab === 'hitos'}
        />
      </div>

      {/* Main Portfolio Manager */}
      <div className="bg-[#0a1929]/40 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm">
        <div className="p-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <h3 className="text-xl font-bold text-white">Gestión de Portfolio</h3>
            <div className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-gray-400 font-mono">
              {filteredProjects.length} RESULTADOS
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Buscar por obra o categoría..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-6 py-3 bg-[#050e17] border border-white/10 rounded-xl focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all text-sm text-white w-full md:w-80 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="p-2">
          <DragDropContext onDragEnd={onReorder}>
            <Droppable droppableId="projects-list">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-1">
                  {filteredProjects.map((project, index) => (
                    <Draggable key={project.id} draggableId={project.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`
                            group flex items-center gap-4 p-4 rounded-xl transition-all duration-300
                            ${snapshot.isDragging ? 'bg-accent/20 border-accent/50 shadow-2xl z-50 scale-[1.02]' : 'hover:bg-white/5 border border-transparent'}
                          `}
                        >
                          <div {...provided.dragHandleProps} className="text-gray-700 hover:text-accent transition-colors cursor-grab active:cursor-grabbing">
                            <GripVertical size={20} />
                          </div>

                          <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border border-white/10 bg-black">
                            <img src={project.image} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-1">
                              <h4 className="text-sm font-bold text-white truncate">{project.title}</h4>
                              {project.isInstitutionalHito && (
                                <span className="flex items-center gap-1 text-[8px] font-black text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded uppercase tracking-tighter">
                                  <Award size={8} /> HITO
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] text-gray-500 font-mono tracking-tighter">{project.category}</span>
                              <span className={`text-[9px] px-2 py-0.5 rounded-sm font-black tracking-tighter ${project.isActualidad ? 'bg-blue-500/10 text-blue-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                                {project.isActualidad ? 'ACTUALIDAD' : 'TRAYECTORIA'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                            <button 
                              onClick={() => onEditProject(project)}
                              className="p-2.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                              title="Editar"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button 
                              onClick={() => onDuplicateProject(project)}
                              className="p-2.5 text-gray-400 hover:text-accent hover:bg-accent/10 rounded-lg transition-all"
                              title="Duplicar"
                            >
                              <Copy size={16} />
                            </button>
                            <button 
                              onClick={() => onDeleteProject(project)}
                              className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                              title="Eliminar"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>

                          <div className="px-4 border-l border-white/5 flex flex-col items-center gap-1">
                             {project.visible ? (
                               <div className="flex flex-col items-center gap-1">
                                 <Eye size={16} className="text-emerald-500" />
                                 <span className="text-[8px] font-bold text-emerald-600">LIVE</span>
                               </div>
                             ) : (
                               <div className="flex flex-col items-center gap-1">
                                 <EyeOff size={16} className="text-gray-600" />
                                 <span className="text-[8px] font-bold text-gray-700">OFF</span>
                               </div>
                             )}
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>

          {filteredProjects.length === 0 && (
            <div className="py-20 text-center">
              <Search size={40} className="mx-auto text-gray-800 mb-4" />
              <p className="text-gray-500 text-sm">No se encontraron proyectos con ese criterio.</p>
              <button onClick={() => {setSearchTerm(''); setActiveTab('all')}} className="mt-4 text-accent text-xs font-bold uppercase tracking-widest hover:underline">Ver todos los proyectos</button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10">
         <div className="p-8 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-all">
            <div>
               <h4 className="text-lg font-bold text-white mb-1">Guía de Gestión</h4>
               <p className="text-sm text-gray-500">¿Cómo optimizar la autoridad de la marca?</p>
            </div>
            <ArrowUpRight className="text-gray-800 group-hover:text-accent transition-colors" />
         </div>
         <div className="p-8 bg-[#C5B358]/5 border border-[#C5B358]/10 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-[#C5B358]/10 transition-all">
            <div>
               <h4 className="text-lg font-bold text-accent mb-1">Métricas de Alcance</h4>
               <p className="text-sm text-gray-500">Próximamente: Integración con Google Search Console.</p>
            </div>
            <Clock className="text-gray-800" />
         </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, onClick, active }: { icon: React.ReactNode, label: string, value: number, onClick: () => void, active: boolean }) => (
  <div 
    onClick={onClick}
    className={`
      p-8 bg-[#0a1929]/80 border rounded-2xl cursor-pointer transition-all duration-500 group
      ${active ? 'border-accent ring-4 ring-accent/10 scale-[1.02]' : 'border-white/10 hover:border-white/20'}
    `}
  >
    <div className="flex items-center gap-6">
      <div className={`p-4 rounded-2xl transition-all duration-500 ${active ? 'bg-accent text-primary' : 'bg-white/5 group-hover:scale-110'}`}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-3xl font-bold text-white tabular-nums">{value}</p>
      </div>
    </div>
  </div>
);

