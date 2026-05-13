import React, { useState } from 'react';
import { Save, X, Image as ImageIcon, Plus, Eye, GripVertical } from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Project } from './projectData';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

interface AdminEditorProps {
  editingProject: Project;
  setEditingProject: React.Dispatch<React.SetStateAction<Project | null>>;
  handleSave: (e: React.FormEvent) => void;
  isSaving: boolean;
  isUploading: boolean;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>, field: 'image' | 'gallery') => void;
  removeGalleryImage: (index: number) => void;
  onCancel: () => void;
}

export const AdminEditor: React.FC<AdminEditorProps> = ({
  editingProject, setEditingProject, handleSave, isSaving, isUploading, handleImageUpload, removeGalleryImage, onCancel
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
    <form onSubmit={handleSave} className="max-w-4xl mx-auto bg-[#0a1929]/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 overflow-hidden animate-luxury-enter">
      <div className="sticky top-0 z-10 bg-[#0a1929] border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white tracking-tight">Editar: <span className="text-accent">{editingProject.title || 'NUEVA_UNIDAD'}</span></h2>
        <div className="flex items-center gap-3">
          <button type="button" onClick={handlePreview} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all">
            <Eye size={18} /> Previsualizar
          </button>
          <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors">Cancelar</button>
          <button type="submit" disabled={isSaving || isUploading} className="flex items-center gap-2 px-6 py-2 bg-accent text-primary text-sm font-bold rounded-lg hover:bg-white transition-all duration-500 disabled:opacity-30 active:scale-95 shadow-lg shadow-accent/20">
            <Save size={18} /> {isSaving ? 'GUARDANDO...' : isUploading ? 'SUBIENDO...' : 'GUARDAR'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 bg-[#050e17]/50">
        {tabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-8 py-4 text-xs font-bold tracking-widest uppercase border-b-2 transition-all duration-500 ${activeTab === tab.id ? 'border-accent text-accent bg-accent/5' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6 space-y-8">
        {activeTab === 'general' && (
          <section className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Título del Proyecto</label>
                  <input required type="text" value={editingProject.title} onChange={e => {
                    const newTitle = e.target.value;
                    const newSlug = newTitle.toLowerCase()
                      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                      .replace(/[^a-z0-9]/g, '-')
                      .replace(/-+/g, '-')
                      .replace(/^-|-$/g, '');
                    setEditingProject({...editingProject, title: newTitle, slug: newSlug});
                  }} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white placeholder:text-gray-700 transition-all font-display italic" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Subtítulo / Localización Corta</label>
                  <input required type="text" value={editingProject.subtitle || ''} onChange={e => setEditingProject({...editingProject, subtitle: e.target.value})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white placeholder:text-gray-700 transition-all" />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Slug (URL_ID)</label>
                  <input required type="text" value={editingProject.slug} onChange={e => setEditingProject({...editingProject, slug: e.target.value})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-accent font-mono" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Rol AG+</label>
                  <input required type="text" value={editingProject.role} onChange={e => setEditingProject({...editingProject, role: e.target.value})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Categoría</label>
                  <input 
                    type="text" 
                    list="category-options"
                    value={editingProject.category} 
                    onChange={e => setEditingProject({...editingProject, category: e.target.value.toUpperCase()})} 
                    className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white"
                    placeholder="Ej: INFRAESTRUCTURA"
                  />
                  <datalist id="category-options">
                    <option value="INFRAESTRUCTURA" />
                    <option value="CULTURA" />
                    <option value="CORPORATIVO" />
                    <option value="PATRIMONIO" />
                    <option value="RESIDENCIAL" />
                    <option value="INDUSTRIAL" />
                    <option value="SALUD" />
                    <option value="EDUCACIÓN" />
                  </datalist>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Estado ejecución</label>
                  <select value={editingProject.status} onChange={e => setEditingProject({...editingProject, status: e.target.value})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white appearance-none">
                    <option value="Finalizado">Finalizado</option>
                    <option value="En curso">En curso</option>
                    <option value="En proyecto">En proyecto</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#050e17]/50 p-6 rounded-xl border border-white/5">
                <div className="space-y-3">
                  <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">Visibilidad Pública</label>
                  <label className="flex items-center cursor-pointer">
                    <div className="relative">
                      <input type="checkbox" className="sr-only" checked={editingProject.visible} onChange={e => setEditingProject({...editingProject, visible: e.target.checked})} />
                      <div className={`block w-10 h-6 rounded-full transition-colors ${editingProject.visible ? 'bg-blue-500' : 'bg-white/10'}`}></div>
                      <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingProject.visible ? 'transform translate-x-4' : ''}`}></div>
                    </div>
                    <span className="ml-3 text-[10px] font-bold text-gray-400">{editingProject.visible ? 'ONLINE' : 'HIDDEN'}</span>
                  </label>
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">Categoría Temporal</label>
                  <label className="flex items-center cursor-pointer">
                    <div className="relative">
                      <input type="checkbox" className="sr-only" checked={editingProject.isActualidad} onChange={e => setEditingProject({...editingProject, isActualidad: e.target.checked})} />
                      <div className={`block w-10 h-6 rounded-full transition-colors ${editingProject.isActualidad ? 'bg-accent' : 'bg-white/10'}`}></div>
                      <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingProject.isActualidad ? 'transform translate-x-4' : ''}`}></div>
                    </div>
                    <span className="ml-3 text-[10px] font-bold text-gray-400">{editingProject.isActualidad ? 'ACTUALIDAD' : 'TRAYECTORIA'}</span>
                  </label>
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">Hito Institucional</label>
                  <label className="flex items-center cursor-pointer">
                    <div className="relative">
                      <input type="checkbox" className="sr-only" checked={!!editingProject.isInstitutionalHito} onChange={e => setEditingProject({...editingProject, isInstitutionalHito: e.target.checked})} />
                      <div className={`block w-10 h-6 rounded-full transition-colors ${editingProject.isInstitutionalHito ? 'bg-emerald-500' : 'bg-white/10'}`}></div>
                      <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingProject.isInstitutionalHito ? 'transform translate-x-4' : ''}`}></div>
                    </div>
                    <span className="ml-3 text-[10px] font-bold text-gray-400">{editingProject.isInstitutionalHito ? 'AUTORIDAD' : 'NORMAL'}</span>
                  </label>
                </div>
              </div>

              <div className="bg-[#050e17]/50 p-6 rounded-xl border border-white/5 space-y-6">
                 <h4 className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] border-b border-white/5 pb-2">Destacar Proyecto en...</h4>
                 <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="space-y-3">
                      <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest">Home</label>
                      <label className="flex items-center cursor-pointer">
                        <div className="relative">
                          <input type="checkbox" className="sr-only" checked={editingProject.highlighted || false} onChange={e => setEditingProject({...editingProject, highlighted: e.target.checked})} />
                          <div className={`block w-10 h-6 rounded-full transition-colors ${editingProject.highlighted ? 'bg-accent' : 'bg-white/10'}`}></div>
                          <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingProject.highlighted ? 'transform translate-x-4' : ''}`}></div>
                        </div>
                        <span className="ml-3 text-[10px] font-bold text-gray-400">{editingProject.highlighted ? 'SÍ' : 'NO'}</span>
                      </label>
                    </div>
                    <div className="space-y-3">
                      <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest">Gerenciamiento</label>
                      <label className="flex items-center cursor-pointer">
                        <div className="relative">
                          <input type="checkbox" className="sr-only" checked={editingProject.highlightedGerenciamiento || false} onChange={e => setEditingProject({...editingProject, highlightedGerenciamiento: e.target.checked})} />
                          <div className={`block w-10 h-6 rounded-full transition-colors ${editingProject.highlightedGerenciamiento ? 'bg-accent' : 'bg-white/10'}`}></div>
                          <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingProject.highlightedGerenciamiento ? 'transform translate-x-4' : ''}`}></div>
                        </div>
                        <span className="ml-3 text-[10px] font-bold text-gray-400">{editingProject.highlightedGerenciamiento ? 'SÍ' : 'NO'}</span>
                      </label>
                    </div>
                    <div className="space-y-3">
                      <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest">Desarrollos</label>
                      <label className="flex items-center cursor-pointer">
                        <div className="relative">
                          <input type="checkbox" className="sr-only" checked={editingProject.highlightedDesarrollos || false} onChange={e => setEditingProject({...editingProject, highlightedDesarrollos: e.target.checked})} />
                          <div className={`block w-10 h-6 rounded-full transition-colors ${editingProject.highlightedDesarrollos ? 'bg-accent' : 'bg-white/10'}`}></div>
                          <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingProject.highlightedDesarrollos ? 'transform translate-x-4' : ''}`}></div>
                        </div>
                        <span className="ml-3 text-[10px] font-bold text-gray-400">{editingProject.highlightedDesarrollos ? 'SÍ' : 'NO'}</span>
                      </label>
                    </div>
                    <div className="space-y-3">
                      <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest">Construcción</label>
                      <label className="flex items-center cursor-pointer">
                        <div className="relative">
                          <input type="checkbox" className="sr-only" checked={editingProject.highlightedConstruccion || false} onChange={e => setEditingProject({...editingProject, highlightedConstruccion: e.target.checked})} />
                          <div className={`block w-10 h-6 rounded-full transition-colors ${editingProject.highlightedConstruccion ? 'bg-accent' : 'bg-white/10'}`}></div>
                          <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingProject.highlightedConstruccion ? 'transform translate-x-4' : ''}`}></div>
                        </div>
                        <span className="ml-3 text-[10px] font-bold text-gray-400">{editingProject.highlightedConstruccion ? 'SÍ' : 'NO'}</span>
                      </label>
                    </div>
                 </div>
              </div>

              <div className="flex items-center gap-8 text-[10px] text-gray-600 font-mono">
                  <span>CREADO: {new Date(editingProject.createdAt).toLocaleString()}</span>
                  {editingProject.updatedAt && <span>ACTUALIZADO: {new Date(editingProject.updatedAt).toLocaleString()}</span>}
              </div>
            </section>
        )}

        {activeTab === 'content' && (
          <section className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">Descripción Corta (Listado)</label>
              </div>
              <textarea required rows={2} value={editingProject.description} onChange={e => setEditingProject({...editingProject, description: e.target.value})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white placeholder:text-gray-700 resize-none transition-all"></textarea>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">Descripción Completa (Detalle)</label>
              </div>
              <div className="bg-[#050e17] rounded-lg overflow-hidden border border-white/10 focus-within:ring-2 focus-within:ring-accent/20 focus-within:border-accent admin-quill-dark">
                <ReactQuill theme="snow" value={editingProject.fullDescription} onChange={(val) => setEditingProject({...editingProject, fullDescription: val})} className="h-48 mb-10 text-white" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Desafío (Opcional)</label>
                <textarea rows={3} value={editingProject.challenge || ''} onChange={e => setEditingProject({...editingProject, challenge: e.target.value})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white placeholder:text-gray-700 resize-none transition-all"></textarea>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Enfoque / Solución (Opcional)</label>
                <textarea rows={3} value={editingProject.approach || ''} onChange={e => setEditingProject({...editingProject, approach: e.target.value})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white placeholder:text-gray-700 resize-none transition-all"></textarea>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'images' && (
          <section className="space-y-8">
            <div className="mb-6">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Imagen de Portada PRINCIPAL</label>
              <div className="flex items-start gap-6 bg-[#050e17]/50 p-6 rounded-xl border border-white/5">
                <div className="w-48 h-32 bg-[#050e17] rounded-lg border border-white/10 overflow-hidden flex-shrink-0 relative shadow-2xl">
                  {editingProject.image ? (
                    <img src={editingProject.image} alt="Portada" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-700">
                      <ImageIcon size={32} />
                      <span className="text-[10px] mt-2 font-mono uppercase">SIN_DATA</span>
                    </div>
                  )}
                </div>
                <div className="flex-1 space-y-4">
                  <input required type="text" placeholder="URL remota de la imagen" value={editingProject.image} onChange={e => setEditingProject({...editingProject, image: e.target.value})} className="w-full px-4 py-2.5 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white placeholder:text-gray-700 font-mono" />
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Procedimiento Local</span>
                    <label className={`cursor-pointer bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all border border-white/10 ${isUploading ? 'opacity-30 pointer-events-none' : ''}`}>
                      {isUploading ? 'PROCESANDO...' : 'CARGAR DESDE DISCO'}
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'image')} disabled={isUploading} />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Galería de Imágenes (Sincronización HUD)</label>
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
                              className="bg-[#050e17] rounded-lg border border-white/10 overflow-hidden relative group shadow-lg"
                            >
                              <div className="aspect-video relative">
                                <img src={img.url} alt={`Galería ${idx}`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div {...provided.dragHandleProps} className="absolute top-1 left-1 bg-[#0a1929]/80 backdrop-blur-sm text-white p-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing border border-white/10">
                                  <GripVertical size={14} />
                                </div>
                                <button type="button" onClick={() => removeGalleryImage(idx)} className="absolute top-1 right-1 bg-red-500/80 backdrop-blur-sm text-white p-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity border border-white/10" title="Eliminar">
                                  <X size={14} />
                                </button>
                              </div>
                              <div className="p-2 border-t border-white/5">
                                <input 
                                  type="text" 
                                  placeholder="Subtítulo pieza..." 
                                  value={img.caption || ''}
                                  onChange={(e) => {
                                    const newGallery = [...editingProject.gallery];
                                    newGallery[idx] = { ...newGallery[idx], caption: e.target.value };
                                    setEditingProject({ ...editingProject, gallery: newGallery });
                                  }}
                                  className="w-full text-[9px] bg-transparent text-gray-400 px-2 py-1 outline-none border border-transparent focus:border-accent/30 rounded font-mono uppercase"
                                />
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                      <label className={`aspect-video bg-[#050e17]/50 border-2 border-dashed border-white/10 rounded-lg flex flex-col items-center justify-center text-gray-600 hover:text-accent hover:border-accent/40 transition-all cursor-pointer ${isUploading ? 'opacity-30 pointer-events-none' : ''}`}>
                        <Plus size={32} />
                        <span className="text-[10px] mt-2 font-bold uppercase tracking-widest">{isUploading ? 'CARGANDO...' : 'AÑADIR'}</span>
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
          <section className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Año de Finalización</label>
                  <input required type="text" value={editingProject.specs.year} onChange={e => setEditingProject({...editingProject, specs: {...editingProject.specs, year: e.target.value}})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white font-mono" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Ubicación Estratégica</label>
                  <input required type="text" value={editingProject.specs.location || ''} onChange={e => setEditingProject({...editingProject, specs: {...editingProject.specs, location: e.target.value}})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white" />
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Cliente / Entidad</label>
                  <input required type="text" value={editingProject.specs.client || ''} onChange={e => setEditingProject({...editingProject, specs: {...editingProject.specs, client: e.target.value}})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Superficie Intervención (m²)</label>
                  <input required type="text" value={editingProject.specs.surface || ''} onChange={e => setEditingProject({...editingProject, specs: {...editingProject.specs, surface: e.target.value}})} className="w-full px-4 py-3 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white font-mono" />
                </div>
              </div>
            </div>
            <div className="bg-[#050e17]/50 p-8 rounded-xl border border-white/5">
              <label className="block text-[10px] font-bold text-accent uppercase tracking-[0.2em] mb-4">Aporte de Valor AG+ (Servicios Técnicos)</label>
              <input required type="text" value={editingProject.specs.services.join(', ')} onChange={e => setEditingProject({...editingProject, specs: {...editingProject.specs, services: e.target.value.split(',').map(s => s.trim()).filter(Boolean)}})} className="w-full px-4 py-4 bg-[#050e17] border border-white/10 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm text-white placeholder:text-gray-700 font-display italic" placeholder="Ej: GERENCIAMIENTO_OBRA, INGENIERÍA_DETALLE, COORDINACIÓN_BIM" />
              <p className="text-[9px] text-gray-600 mt-3 font-mono">SEPARAR UNIDADES MEDIANTE COMA ( , )</p>
            </div>
          </section>
        )}
      </div>
    </form>
  );
};
