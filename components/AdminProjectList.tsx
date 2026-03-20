import React from 'react';
import { Project } from './projectData';
import { GripVertical, Image as ImageIcon, Trash2, Copy } from 'lucide-react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

interface AdminProjectListProps {
  projects: Project[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  editingProject: Project | null;
  setEditingProject: (project: Project | null) => void;
  handleDragEnd: (result: DropResult) => void;
  handleDelete: (id: string) => void;
  handleDuplicate: (project: Project) => void;
}

export const AdminProjectList: React.FC<AdminProjectListProps> = ({
  projects, searchTerm, setSearchTerm, editingProject, setEditingProject, handleDragEnd, handleDelete, handleDuplicate
}) => {
  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto p-2">
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="projects-list">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef}>
              {filteredProjects.map((p, index) => (
                <Draggable key={p.id} draggableId={p.id} index={index}>
                  {(provided, snapshot) => (
                    <div 
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      onClick={() => setEditingProject(p)}
                      className={`p-3 mb-2 rounded-lg cursor-pointer transition-all flex items-center gap-3 group ${editingProject?.id === p.id ? 'bg-[#C5B358]/10 border border-[#C5B358]/30' : 'hover:bg-gray-100 border border-transparent'} ${snapshot.isDragging ? 'shadow-lg bg-white' : ''}`}
                    >
                      <div {...provided.dragHandleProps} className="text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing" title="Arrastrar para reordenar">
                        <GripVertical size={16} />
                      </div>
                      <div className="w-12 h-12 rounded bg-gray-200 overflow-hidden flex-shrink-0">
                        {p.image ? <img src={p.image} alt={p.title} className="w-full h-full object-cover" /> : <ImageIcon className="w-full h-full p-3 text-gray-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-gray-900 truncate" title={p.title}>{p.title}</h3>
                        <p className="text-xs text-gray-500 truncate" title={p.category}>{p.category}</p>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={(e) => { e.stopPropagation(); handleDuplicate(p); }} className="p-1.5 text-gray-400 hover:text-[#C5B358] rounded-md hover:bg-gray-200" title="Duplicar">
                          <Copy size={16} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); handleDelete(p.id); }} className="p-1.5 text-gray-400 hover:text-red-500 rounded-md hover:bg-gray-200" title="Eliminar">
                          <Trash2 size={16} />
                        </button>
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
    </div>
  );
};
