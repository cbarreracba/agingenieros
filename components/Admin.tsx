import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, storage } from '../firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Project, getProjects, saveProjectToDB, deleteProjectFromDB, getBasePath, initialProjects } from './projectData';
import { Edit2, LogOut, CheckCircle, AlertCircle, Plus, Search } from 'lucide-react';
import { AdminSidebar } from './AdminSidebar';
import { AdminEditor } from './AdminEditor';
import { AdminLogin } from './AdminLogin';
import imageCompression from 'browser-image-compression';
import { GoogleGenAI } from '@google/genai';
import { DropResult } from '@hello-pangea/dnd';

const Admin: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'editor'>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);

  useEffect(() => {
    if (isLoggedIn) {
      loadProjects();
    }
  }, [isLoggedIn]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await getProjects(true); // force refresh
      setProjects(data);
    } catch (e) {
      showToast('Error al cargar proyectos desde la base de datos, usando datos de respaldo', 'error');
      setProjects(initialProjects); // Fallback to mock data
    }
  };

  const loadDemoProjects = async () => {
    setIsSaving(true);
    console.log("Starting to load demo projects...");
    try {
      let allSuccess = true;
      for (const project of initialProjects) {
        console.log(`Saving project: ${project.title}`);
        const success = await saveProjectToDB(project);
        if (!success) allSuccess = false;
      }
      
      if (allSuccess) {
        console.log("All demo projects saved.");
        showToast('Proyectos demo cargados correctamente', 'success');
      } else {
        console.error("Some demo projects failed to save.");
        showToast('Error de permisos al cargar algunos proyectos', 'error');
      }
      loadProjects();
    } catch (e) {
      console.error("Error loading demo projects:", e);
      showToast('Error al cargar proyectos demo', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDuplicate = async (project: Project) => {
    const newProject = {
      ...project,
      id: crypto.randomUUID(),
      slug: `${project.slug}-copy-${Date.now()}`,
      title: `${project.title} (Copia)`,
    };
    setIsSaving(true);
    try {
      await saveProjectToDB(newProject);
      showToast('Proyecto duplicado correctamente', 'success');
      loadProjects();
    } catch (e) {
      showToast('Error al duplicar proyecto', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setLoginError('');
    } catch (e) {
      setLoginError('Credenciales inválidas');
    }
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    // Manual validation for all required fields since some might be hidden in other tabs
    if (!editingProject.title?.trim()) {
      showToast('El título es obligatorio (Pestaña General)', 'error');
      return;
    }
    if (!editingProject.subtitle?.trim()) {
      showToast('El subtítulo es obligatorio (Pestaña General)', 'error');
      return;
    }
    if (!editingProject.slug?.trim()) {
      showToast('El slug es obligatorio (Pestaña General)', 'error');
      return;
    }
    if (!editingProject.role?.trim()) {
      showToast('El Rol AG+ es obligatorio (Pestaña General)', 'error');
      return;
    }
    if (!editingProject.description?.trim()) {
      showToast('La descripción corta es obligatoria (Pestaña Contenido)', 'error');
      return;
    }
    if (!editingProject.fullDescription || editingProject.fullDescription.trim() === '' || editingProject.fullDescription === '<p><br></p>') {
      showToast('La descripción completa es obligatoria (Pestaña Contenido)', 'error');
      return;
    }
    if (!editingProject.challenge?.trim()) {
      showToast('El desafío es obligatorio (Pestaña Contenido)', 'error');
      return;
    }
    if (!editingProject.approach?.trim()) {
      showToast('El enfoque es obligatorio (Pestaña Contenido)', 'error');
      return;
    }
    if (!editingProject.image || editingProject.image.trim() === '') {
      showToast('La imagen de portada es obligatoria (Pestaña Imágenes)', 'error');
      return;
    }
    if (editingProject.gallery.length === 0) {
      showToast('Debe agregar al menos una imagen a la galería (Pestaña Imágenes)', 'error');
      return;
    }
    if (!editingProject.specs.year?.trim()) {
      showToast('El año es obligatorio (Pestaña Specs)', 'error');
      return;
    }
    if (!editingProject.specs.location?.trim()) {
      showToast('La ubicación es obligatoria (Pestaña Specs)', 'error');
      return;
    }
    if (!editingProject.specs.client?.trim()) {
      showToast('El cliente es obligatorio (Pestaña Specs)', 'error');
      return;
    }
    if (!editingProject.specs.surface?.trim()) {
      showToast('La superficie es obligatoria (Pestaña Specs)', 'error');
      return;
    }
    if (!editingProject.specs.services || editingProject.specs.services.length === 0) {
      showToast('Debe agregar al menos un servicio en Aporte de valor AG+ (Pestaña Specs)', 'error');
      return;
    }

    // Check document size to prevent Firestore errors (limit is 1MB)
    const docSize = new Blob([JSON.stringify(editingProject)]).size;
    if (docSize > 900000) {
      showToast('El proyecto es demasiado grande. Elimina algunas imágenes o usa URLs externas.', 'error');
      return;
    }

    setIsSaving(true);
    try {
      const success = await saveProjectToDB(editingProject);
      if (success) {
        showToast('Proyecto guardado correctamente', 'success');
        setEditingProject(null);
        loadProjects();
      } else {
        showToast('Error al guardar el proyecto', 'error');
      }
    } catch (error) {
      console.error("Save error:", error);
      showToast('Error de permisos al guardar', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = (id: string) => {
    setProjectToDelete(id);
  };

  const confirmDelete = async () => {
    if (!projectToDelete) return;
    const success = await deleteProjectFromDB(projectToDelete);
    if (success) {
      showToast('Proyecto eliminado', 'success');
      loadProjects();
      if (editingProject?.id === projectToDelete) {
        setEditingProject(null);
      }
    } else {
      showToast('Error al eliminar', 'error');
    }
    setProjectToDelete(null);
  };

  const handleCreateNew = () => {
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      slug: `nuevo-proyecto-${Date.now()}`,
      title: '',
      category: 'INFRAESTRUCTURA',
      role: '',
      status: 'En curso',
      description: '',
      fullDescription: '',
      image: '',
      gallery: [],
      challenge: '',
      approach: '',
      specs: { year: new Date().getFullYear().toString(), services: [] },
      highlighted: false,
      confidential: false,
      visible: true,
      createdAt: new Date().toISOString()
    };
    setEditingProject(newProject);
    setView('editor');
  };

  const generateWithAI = async (field: 'description' | 'fullDescription' | 'challenge' | 'approach') => {
    if (!editingProject?.title) {
      showToast('Ingresa un título primero para generar contenido', 'error');
      return;
    }

    setIsGenerating(true);
    showToast('Generando contenido con IA...', 'success');

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('No se encontró la API Key de Gemini');
      }

      const ai = new GoogleGenAI({ apiKey });
      
      let prompt = '';
      const context = `Proyecto de arquitectura/ingeniería llamado "${editingProject.title}" en la categoría "${editingProject.category}".`;
      
      switch (field) {
        case 'description':
          prompt = `${context} Escribe una descripción corta (máximo 2 líneas) atractiva para un listado de proyectos.`;
          break;
        case 'fullDescription':
          prompt = `${context} Escribe una descripción completa y detallada del proyecto. Usa formato HTML básico (párrafos, negritas, listas) ya que se mostrará en un editor de texto enriquecido.`;
          break;
        case 'challenge':
          prompt = `${context} Describe cuál podría haber sido el principal desafío técnico o de diseño de este proyecto en un párrafo corto.`;
          break;
        case 'approach':
          prompt = `${context} Describe cuál fue el enfoque o la solución arquitectónica/ingenieril aplicada para resolver el desafío en un párrafo corto.`;
          break;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      if (response.text) {
        setEditingProject(prev => prev ? { ...prev, [field]: response.text } : null);
        showToast('Contenido generado exitosamente', 'success');
      }
    } catch (error) {
      console.error(error);
      showToast('Error al generar con IA. Verifica tu API Key.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(projects);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update order property
    const updatedItems = items.map((item, index) => ({
      ...item,
      order: index
    }));

    setProjects(updatedItems);
    
    // Save all projects to update their order in DB
    // To avoid spamming the server, we can save them sequentially
    showToast('Guardando nuevo orden...', 'success');
    try {
      for (const item of updatedItems) {
        await saveProjectToDB(item);
      }
      showToast('Orden actualizado', 'success');
    } catch (e) {
      showToast('Error al actualizar el orden', 'error');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'image' | 'gallery') => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    // Reset input so the same file can be selected again if needed
    e.target.value = '';

    setIsUploading(true);
    showToast(`Procesando ${files.length} imagen(es), por favor espera...`, 'success');

    try {
      const options = {
        maxSizeMB: 0.8,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
        fileType: 'image/webp',
        initialQuality: 0.85
      };

      const uploadedUrls: string[] = [];

      for (const file of files) {
        const compressedFile = await imageCompression(file, options);

        try {
          const fileName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
          const storageRef = ref(storage, `projects/${fileName}`);
          
          // Add a 5-second timeout to prevent infinite hanging if Storage is not enabled
          const uploadPromise = uploadBytes(storageRef, compressedFile);
          const timeoutPromise = new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Storage upload timeout')), 5000)
          );
          
          await Promise.race([uploadPromise, timeoutPromise]);
          const downloadUrl = await getDownloadURL(storageRef);
          
          uploadedUrls.push(downloadUrl);
        } catch (storageError) {
          console.warn("Firebase Storage failed, falling back to Base64:", storageError);
          if (files.length === 1 || uploadedUrls.length === 0) {
            showToast('Storage no configurado. Comprimiendo extra para BD...', 'error');
          }
          
          // Re-compress for Base64 fallback (Firestore 1MB limit)
          const fallbackOptions = {
            maxSizeMB: 0.05, // 50KB max to ensure it fits in Firestore
            maxWidthOrHeight: 800,
            useWebWorker: true,
            fileType: 'image/webp'
          };
          const ultraCompressedFile = await imageCompression(file, fallbackOptions);
          
          await new Promise<void>((resolve) => {
            const reader = new FileReader();
            reader.readAsDataURL(ultraCompressedFile);
            reader.onloadend = () => {
              const base64data = reader.result as string;
              uploadedUrls.push(base64data);
              resolve();
            };
          });
        }
      }

      if (field === 'image') {
        setEditingProject(prev => prev ? { ...prev, image: uploadedUrls[0] } : null);
      } else {
        const newGalleryImages = uploadedUrls.map(url => ({ url, caption: '' }));
        setEditingProject(prev => prev ? { ...prev, gallery: [...prev.gallery, ...newGalleryImages] } : null);
      }
      
      showToast(`${files.length} imagen(es) subida(s) correctamente`, 'success');
    } catch (error) {
      console.error("Upload error:", error);
      showToast('Error al procesar imagen(es)', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const removeGalleryImage = (index: number) => {
    setEditingProject(prev => {
      if (!prev) return null;
      const newGallery = [...prev.gallery];
      newGallery.splice(index, 1);
      return { ...prev, gallery: newGallery };
    });
  };

  const handleEdit = (project: Project | null) => {
    setEditingProject(project);
    if (project) setView('editor');
  };

  const handleBackToDashboard = () => {
    setEditingProject(null);
    setView('dashboard');
  };

  if (!isLoggedIn) {
    return <AdminLogin email={email} setEmail={setEmail} password={password} setPassword={setPassword} handleLogin={handleLogin} loginError={loginError} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans text-gray-900">
      <AdminSidebar 
        projects={projects}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        editingProject={editingProject}
        setEditingProject={handleEdit}
        handleCreateNew={handleCreateNew}
        setIsLoggedIn={setIsLoggedIn}
        handleDragEnd={handleDragEnd}
        handleDelete={handleDelete}
        handleDuplicate={handleDuplicate}
        onDashboardClick={handleBackToDashboard}
      />

      <div className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-8">
        {toast && (
          <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg text-white ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'} animate-fade-in`}>
            {toast.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        )}

        {projectToDelete && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full mx-4">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Eliminar Proyecto</h3>
              <p className="text-gray-600 mb-6 text-sm">¿Estás seguro de que deseas eliminar este proyecto? Esta acción no se puede deshacer.</p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setProjectToDelete(null)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                <button onClick={confirmDelete} className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg">Eliminar</button>
              </div>
            </div>
          </div>
        )}

        {view === 'editor' && editingProject ? (
          <AdminEditor 
            editingProject={editingProject}
            setEditingProject={setEditingProject}
            handleSave={handleSave}
            isSaving={isSaving}
            isGenerating={isGenerating}
            isUploading={isUploading}
            generateWithAI={generateWithAI}
            handleImageUpload={handleImageUpload}
            removeGalleryImage={removeGalleryImage}
            onCancel={handleBackToDashboard}
          />
        ) : (
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
              <button onClick={handleCreateNew} className="flex items-center gap-2 bg-[#C5B358] text-[#0a1929] px-4 py-2 rounded-lg font-bold hover:bg-yellow-500 transition-colors shadow-sm">
                <Plus size={18} /> Nuevo Proyecto
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Total Proyectos</p>
                <p className="text-3xl font-bold text-gray-900">{projects.length}</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Destacados</p>
                <p className="text-3xl font-bold text-emerald-600">{projects.filter(p => p.highlighted).length}</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Visibles</p>
                <p className="text-3xl font-bold text-blue-600">{projects.filter(p => p.visible).length}</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Confidenciales</p>
                <p className="text-3xl font-bold text-red-600">{projects.filter(p => p.confidential).length}</p>
              </div>
            </div>

            {/* Recent Projects Table/List */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Proyectos Recientes</h3>
                <div className="flex items-center gap-2">
                   <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                      <input 
                        type="text" 
                        placeholder="Filtrar..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-8 pr-3 py-1.5 bg-white border border-gray-300 rounded-md text-xs focus:ring-1 focus:ring-[#C5B358] outline-none"
                      />
                   </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold">
                    <tr>
                      <th className="px-6 py-3">Proyecto</th>
                      <th className="px-6 py-3">Categoría</th>
                      <th className="px-6 py-3">Estado</th>
                      <th className="px-6 py-3">Visibilidad</th>
                      <th className="px-6 py-3 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {projects
                      .filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()))
                      .slice(0, 10)
                      .map(project => (
                      <tr key={project.id} className="hover:bg-gray-50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded bg-gray-100 overflow-hidden flex-shrink-0">
                              <img src={project.image} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="font-bold text-gray-900">{project.title}</p>
                              <p className="text-[10px] text-gray-500">{project.role}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-[10px] font-bold">{project.category}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                            project.status === 'Finalizado' ? 'bg-emerald-100 text-emerald-700' : 
                            project.status === 'En curso' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                          }`}>{project.status}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                             {project.visible ? <CheckCircle size={14} className="text-emerald-500" /> : <AlertCircle size={14} className="text-gray-300" />}
                             <span className="text-[10px]">{project.visible ? 'Público' : 'Oculto'}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEdit(project)} className="p-1.5 text-gray-400 hover:text-[#C5B358] hover:bg-gray-100 rounded transition-colors" title="Editar">
                              <Edit2 size={16} />
                            </button>
                            <button onClick={() => handleDuplicate(project)} className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-gray-100 rounded transition-colors" title="Duplicar">
                              <Plus size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {projects.length === 0 && (
                <div className="py-12 text-center text-gray-500">
                   <p>No hay proyectos para mostrar.</p>
                   <button onClick={loadDemoProjects} className="mt-4 text-[#C5B358] font-bold hover:underline">Cargar proyectos demo</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
