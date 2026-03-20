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
  handleDelete: (id: string) => void;
  handleDuplicate: (project: Project) => void;
  onDashboardClick: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  projects, searchTerm, setSearchTerm, editingProject, setEditingProject, handleCreateNew, setIsLoggedIn, handleDragEnd, handleDelete, handleDuplicate, onDashboardClick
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
    <div className="w-full md:w-80 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
        <div onClick={onDashboardClick} className="cursor-pointer group">
          <h1 className="text-xl font-bold text-gray-900 group-hover:text-[#C5B358] transition-colors">AG+ Admin</h1>
          <p className="text-xs text-gray-500">{projects.length} proyectos</p>
        </div>
        <div className="flex gap-2">
          <a href="/" className="text-gray-400 hover:text-gray-900 transition-colors" title="Volver al sitio">
            <ExternalLink size={20} />
          </a>
          <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition-colors" title="Cerrar Sesión">
            <LogOut size={20} />
          </button>
        </div>
      </div>
      
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar proyectos..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 border-transparent rounded-lg focus:bg-white focus:border-[#C5B358] focus:ring-2 focus:ring-[#C5B358]/20 transition-all text-sm"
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
      
      <div className="p-4 border-t border-gray-200 bg-white">
        <button 
          onClick={handleCreateNew}
          className="w-full flex items-center justify-center gap-2 bg-[#0a1929] text-white py-2.5 rounded-lg hover:bg-[#132f4c] transition-colors text-sm font-medium"
          title="Crear nuevo proyecto"
        >
          <Plus size={18} /> Nuevo Proyecto
        </button>
      </div>
    </div>
  );
};
