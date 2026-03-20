import React, { useState } from 'react';
import { Save, X, Image as ImageIcon, Plus, Wand2, Eye, GripVertical } from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Project } from './projectData';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

interface AdminEditorProps {
  editingProject: Project;
  setEditingProject: React.Dispatch<React.SetStateAction<Project | null>>;
  handleSave: (e: React.FormEvent) => void;
  isSaving: boolean;
  isGenerating: boolean;
  isUploading: boolean;
  generateWithAI: (field: 'description' | 'fullDescription' | 'challenge' | 'approach') => void;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>, field: 'image' | 'gallery') => void;
  removeGalleryImage: (index: number) => void;
  onCancel: () => void;
}

export const AdminEditor: React.FC<AdminEditorProps> = ({
  editingProject, setEditingProject, handleSave, isSaving, isGenerating, isUploading, generateWithAI, handleImageUpload, removeGalleryImage, onCancel
}) => {
  const [activeTab, setActiveTab] = useState<'general' | 'content' | 'images' | 'specs'>('general');

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'content', label: 'Contenido' },
    { id: 'images', label: 'Imágenes' },
    { id: 'specs', label: 'Specs' },
  ] as const;

  const handlePreview = () => {
    // Basic preview logic: open a new tab with the project detail page
    window.open(`/projects/${editingProject.slug}`, '_blank');
  };

  const handleGalleryDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    
    const items = Array.from(editingProject.gallery);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    
    setEditingProject({ ...editingProject, gallery: items });
  };

  return (
    <form onSubmit={handleSave} className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Editar: {editingProject.title || 'Nuevo Proyecto'}</h2>
        <div className="flex items-center gap-3">
          <button type="button" onClick={handlePreview} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Eye size={18} /> Previsualizar
          </button>
          <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">Cancelar</button>
          <button type="submit" disabled={isSaving || isUploading} className="flex items-center gap-2 px-5 py-2 bg-[#C5B358] text-[#0a1929] text-sm font-bold rounded-lg hover:bg-yellow-500 transition-colors disabled:opacity-50">
            <Save size={18} /> {isSaving ? 'Guardando...' : isUploading ? 'Subiendo...' : 'Guardar'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id ? 'border-[#C5B358] text-[#C5B358]' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6 space-y-8">
        {activeTab === 'general' && (
          <section className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Título</label>
                <input required type="text" value={editingProject.title} onChange={e => setEditingProject({...editingProject, title: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Subtítulo</label>
                <input required type="text" value={editingProject.subtitle || ''} onChange={e => setEditingProject({...editingProject, subtitle: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Slug (URL amigable)</label>
                <input required type="text" value={editingProject.slug} onChange={e => setEditingProject({...editingProject, slug: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm font-mono" />
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Rol AG+</label>
                  <input required type="text" value={editingProject.role} onChange={e => setEditingProject({...editingProject, role: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Categoría</label>
                  <select value={editingProject.category} onChange={e => setEditingProject({...editingProject, category: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm">
                    <option value="INFRAESTRUCTURA">INFRAESTRUCTURA</option>
                    <option value="CULTURA">CULTURA</option>
                    <option value="CORPORATIVO">CORPORATIVO</option>
                    <option value="PATRIMONIO">PATRIMONIO</option>
                    <option value="RESIDENCIAL">RESIDENCIAL</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Estado</label>
                  <select value={editingProject.status} onChange={e => setEditingProject({...editingProject, status: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm">
                    <option value="Finalizado">Finalizado</option>
                    <option value="En curso">En curso</option>
                    <option value="En proyecto">En proyecto</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Mostrar en Inicio (Destacado)</label>
                  <label className="flex items-center cursor-pointer">
                    <div className="relative">
                      <input type="checkbox" className="sr-only" checked={editingProject.highlighted} onChange={e => setEditingProject({...editingProject, highlighted: e.target.checked})} />
                      <div className={`block w-10 h-6 rounded-full transition-colors ${editingProject.highlighted ? 'bg-[#C5B358]' : 'bg-gray-300'}`}></div>
                      <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingProject.highlighted ? 'transform translate-x-4' : ''}`}></div>
                    </div>
                    <span className="ml-3 text-sm text-gray-700">{editingProject.highlighted ? 'Sí' : 'No'}</span>
                  </label>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Visible en Portfolio</label>
                  <label className="flex items-center cursor-pointer">
                    <div className="relative">
                      <input type="checkbox" className="sr-only" checked={editingProject.visible} onChange={e => setEditingProject({...editingProject, visible: e.target.checked})} />
                      <div className={`block w-10 h-6 rounded-full transition-colors ${editingProject.visible ? 'bg-emerald-500' : 'bg-gray-300'}`}></div>
                      <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingProject.visible ? 'transform translate-x-4' : ''}`}></div>
                    </div>
                    <span className="ml-3 text-sm text-gray-700">{editingProject.visible ? 'Sí' : 'No'}</span>
                  </label>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Proyecto Confidencial (NDA)</label>
                  <label className="flex items-center cursor-pointer">
                    <div className="relative">
                      <input type="checkbox" className="sr-only" checked={editingProject.confidential} onChange={e => setEditingProject({...editingProject, confidential: e.target.checked})} />
                      <div className={`block w-10 h-6 rounded-full transition-colors ${editingProject.confidential ? 'bg-red-500' : 'bg-gray-300'}`}></div>
                      <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingProject.confidential ? 'transform translate-x-4' : ''}`}></div>
                    </div>
                    <span className="ml-3 text-sm text-gray-700">{editingProject.confidential ? 'Sí' : 'No'}</span>
                  </label>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'content' && (
          <section className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-gray-600">Descripción Corta (Listado)</label>
                <button type="button" onClick={() => generateWithAI('description')} disabled={isGenerating} className="text-xs flex items-center gap-1 text-[#C5B358] hover:text-yellow-600 font-medium" title="Generar con IA">
                  <Wand2 size={12} /> IA
                </button>
              </div>
              <textarea required rows={2} value={editingProject.description} onChange={e => setEditingProject({...editingProject, description: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm resize-none"></textarea>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-gray-600">Descripción Completa (Detalle)</label>
                <button type="button" onClick={() => generateWithAI('fullDescription')} disabled={isGenerating} className="text-xs flex items-center gap-1 text-[#C5B358] hover:text-yellow-600 font-medium" title="Generar con IA">
                  <Wand2 size={12} /> IA
                </button>
              </div>
              <div className="bg-white rounded-lg overflow-hidden border border-gray-300 focus-within:ring-2 focus-within:ring-[#C5B358]/20 focus-within:border-[#C5B358]">
                <ReactQuill theme="snow" value={editingProject.fullDescription} onChange={(val) => setEditingProject({...editingProject, fullDescription: val})} className="h-48 mb-10" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-gray-600">El Desafío</label>
                  <button type="button" onClick={() => generateWithAI('challenge')} disabled={isGenerating} className="text-xs flex items-center gap-1 text-[#C5B358] hover:text-yellow-600 font-medium" title="Generar con IA">
                    <Wand2 size={12} /> IA
                  </button>
                </div>
                <textarea required rows={3} value={editingProject.challenge} onChange={e => setEditingProject({...editingProject, challenge: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm resize-none"></textarea>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-gray-600">El Enfoque</label>
                  <button type="button" onClick={() => generateWithAI('approach')} disabled={isGenerating} className="text-xs flex items-center gap-1 text-[#C5B358] hover:text-yellow-600 font-medium" title="Generar con IA">
                    <Wand2 size={12} /> IA
                  </button>
                </div>
                <textarea required rows={3} value={editingProject.approach} onChange={e => setEditingProject({...editingProject, approach: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm resize-none"></textarea>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'images' && (
          <section className="space-y-6">
            <div className="mb-6">
              <label className="block text-xs font-semibold text-gray-600 mb-2">Imagen de Portada</label>
              <div className="flex items-start gap-4">
                <div className="w-40 h-28 bg-gray-100 rounded-lg border border-gray-200 overflow-hidden flex-shrink-0 relative group">
                  {editingProject.image ? (
                    <img src={editingProject.image} alt="Portada" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                      <ImageIcon size={24} />
                      <span className="text-[10px] mt-1">Sin imagen</span>
                    </div>
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <input required type="text" placeholder="URL de la imagen" value={editingProject.image} onChange={e => setEditingProject({...editingProject, image: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm" />
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">o</span>
                    <label className={`cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-md text-xs font-medium transition-colors border border-gray-300 ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}>
                      {isUploading ? 'Procesando...' : 'Subir desde PC'}
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'image')} disabled={isUploading} />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-2">Galería de Imágenes (Arrastra para reordenar)</label>
              <DragDropContext onDragEnd={handleGalleryDragEnd}>
                <Droppable droppableId="gallery" direction="horizontal">
                  {(provided) => (
                    <div 
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3"
                    >
                      {editingProject.gallery.map((img, idx) => (
                        <Draggable key={`${img}-${idx}`} draggableId={`${img}-${idx}`} index={idx}>
                          {(provided) => (
                            <div 
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className="bg-gray-100 rounded-lg border border-gray-200 overflow-hidden relative group"
                            >
                              <div className="aspect-video relative">
                                <img src={img.url} alt={`Galería ${idx}`} className="w-full h-full object-cover" />
                                <div {...provided.dragHandleProps} className="absolute top-1 left-1 bg-black/50 text-white p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing">
                                  <GripVertical size={14} />
                                </div>
                                <button type="button" onClick={() => removeGalleryImage(idx)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity" title="Eliminar">
                                  <X size={14} />
                                </button>
                              </div>
                              <div className="p-2">
                                <input 
                                  type="text" 
                                  placeholder="Añadir subtítulo..." 
                                  value={img.caption || ''}
                                  onChange={(e) => {
                                    const newGallery = [...editingProject.gallery];
                                    newGallery[idx] = { ...newGallery[idx], caption: e.target.value };
                                    setEditingProject({ ...editingProject, gallery: newGallery });
                                  }}
                                  className="w-full text-[10px] bg-white border border-gray-200 rounded px-2 py-1 outline-none focus:border-[#C5B358]"
                                />
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                      <label className={`aspect-video bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:bg-gray-100 hover:border-gray-400 transition-colors cursor-pointer ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}>
                        <Plus size={24} />
                        <span className="text-xs mt-1 font-medium">{isUploading ? 'Subiendo...' : 'Añadir'}</span>
                        <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleImageUpload(e, 'gallery')} disabled={isUploading} />
                      </label>
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </div>
          </section>
        )}

        {activeTab === 'specs' && (
          <section className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Año</label>
                <input required type="text" value={editingProject.specs.year} onChange={e => setEditingProject({...editingProject, specs: {...editingProject.specs, year: e.target.value}})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Ubicación</label>
                <input required type="text" value={editingProject.specs.location || ''} onChange={e => setEditingProject({...editingProject, specs: {...editingProject.specs, location: e.target.value}})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Cliente</label>
                <input required type="text" value={editingProject.specs.client || ''} onChange={e => setEditingProject({...editingProject, specs: {...editingProject.specs, client: e.target.value}})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Superficie</label>
                <input required type="text" value={editingProject.specs.surface || ''} onChange={e => setEditingProject({...editingProject, specs: {...editingProject.specs, surface: e.target.value}})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Aporte de valor AG+ (Servicios, separados por coma)</label>
              <input required type="text" value={editingProject.specs.services.join(', ')} onChange={e => setEditingProject({...editingProject, specs: {...editingProject.specs, services: e.target.value.split(',').map(s => s.trim()).filter(Boolean)}})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C5B358]/20 focus:border-[#C5B358] outline-none text-sm" placeholder="Ej: Gerenciamiento de obra, Ingeniería de detalle, Coordinación" />
            </div>
          </section>
        )}
      </div>
    </form>
  );
};
