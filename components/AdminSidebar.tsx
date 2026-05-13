import React from 'react';
import { LogOut, Search, Plus, ExternalLink } from 'lucide-react';
import { DropResult } from '@hello-pangea/dnd';
import { Project } from './projectData';
import { AdminProjectList } from './AdminProjectList';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

interface AdminSidebarProps {
  projects: Project[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  editingProject: Project | null;
  setEditingProject: (project: Project | null) => void;
  handleCreateNew: () => void;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
  handleDragEnd: (result: DropResult) => void;
  handleDelete: (project: Project) => void;
  handleDuplicate: (project: Project) => void;
  onDashboardClick: () => void;
  onClose?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  projects, searchTerm, setSearchTerm, editingProject, setEditingProject, handleCreateNew, setIsLoggedIn, handleDragEnd, handleDelete, handleDuplicate, onDashboardClick, onClose
}) => {
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsLoggedIn(false);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <div className="w-full md:w-80 bg-[#0a1929] border-r border-white/10 flex flex-col h-screen sticky top-0 z-50">
      <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#050e17]/50 backdrop-blur-md">
        <div onClick={onDashboardClick} className="cursor-pointer group">
          <h1 className="text-xl font-bold text-white group-hover:text-[#C5B358] transition-colors">AG+ Admin</h1>
          <p className="text-[10px] text-gray-400 font-mono tracking-wider uppercase">{projects.length} unidades_datos</p>
        </div>
        <div className="flex gap-2">
          {onClose && (
            <button onClick={onClose} className="md:hidden lg:flex text-gray-500 hover:text-white transition-colors p-1" title="Ocultar listado">
              <span className="material-symbols-outlined text-lg">side_navigation</span>
            </button>
          )}
          <a href="/" target="_blank" className="text-gray-400 hover:text-accent transition-colors" title="Volver al sitio">
            <ExternalLink size={20} />
          </a>
          <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition-colors" title="Cerrar Sesión">
            <LogOut size={20} />
          </button>
        </div>
      </div>
      
      <div className="p-4 border-b border-white/10 bg-[#050e17]/30">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Filtrar base de datos..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#0a1929] border border-white/10 rounded-lg focus:border-[#C5B358] focus:ring-2 focus:ring-[#C5B358]/20 transition-all text-sm text-white placeholder:text-gray-600 outline-none"
          />
        </div>
      </div>

      <AdminProjectList 
        projects={projects}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        editingProject={editingProject}
        setEditingProject={setEditingProject}
        handleDragEnd={handleDragEnd}
        handleDelete={handleDelete}
        handleDuplicate={handleDuplicate}
      />
      
      <div className="p-4 border-t border-white/10 bg-[#0a1929]/50">
        <button 
          onClick={handleCreateNew}
          className="w-full flex items-center justify-center gap-2 bg-accent text-primary py-2.5 rounded-lg hover:bg-white transition-all duration-500 text-sm font-bold active:scale-95 shadow-lg shadow-accent/20"
          title="Crear nuevo proyecto"
        >
          <Plus size={18} /> Nuevo Proyecto
        </button>
      </div>
    </div>
  );
};
