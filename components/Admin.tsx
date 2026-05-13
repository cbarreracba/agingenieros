import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, storage } from '../firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Project, getProjects, saveProjectToDB, deleteProjectFromDB, getBasePath, initialProjects } from './projectData';
import { Edit2, LogOut, CheckCircle, AlertCircle, Plus, Search, Star, Trash2, RefreshCw } from 'lucide-react';
import { AdminSidebar } from './AdminSidebar';
import { AdminEditor } from './AdminEditor';
import { AdminLogin } from './AdminLogin';
import { AdminDashboard } from './AdminDashboard';
import imageCompression from 'browser-image-compression';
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
  const [isUploading, setIsUploading] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
      visible: false,
      createdAt: new Date().toISOString(),
      updatedAt: undefined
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
      const updatedProject = { ...editingProject, updatedAt: new Date().toISOString() };
      const success = await saveProjectToDB(updatedProject);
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

  const handleDelete = (project: Project) => {
    setProjectToDelete(project);
  };

  const confirmDelete = async () => {
    if (!projectToDelete) return;
    const success = await deleteProjectFromDB(projectToDelete);
    if (success) {
      showToast('Proyecto eliminado', 'success');
      loadProjects();
      if (editingProject?.id === projectToDelete.id) {
        setEditingProject(null);
      }
    } else {
      showToast('Error al eliminar', 'error');
    }
    setProjectToDelete(null);
  };



  const handleClearCache = () => {
    localStorage.removeItem('agplus_projects_cache');
    showToast('Caché local de proyectos y URLs antiguas limpiado', 'success');
    loadProjects();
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
      specs: { year: new Date().getFullYear().toString(), services: [] },
      highlighted: false,
      visible: true,
      isActualidad: false,
      isInstitutionalHito: false,
      highlightedGerenciamiento: false,
      highlightedDesarrollos: false,
      highlightedConstruccion: false,
      createdAt: new Date().toISOString()
    };
    setEditingProject(newProject);
    setView('editor');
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
    <div className="min-h-screen bg-[#050e17] flex flex-col font-display text-white selection:bg-accent selection:text-primary">
      <div className="flex-1 overflow-y-auto bg-[#050e17] p-4 md:p-8 relative">
        {/* Background HUD Decor */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'radial-gradient(rgba(197,179,88,0.1) 1px, transparent 1px)', 
            backgroundSize: '30px 30px' 
          }}></div>
        </div>
        
        {toast && (
          <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg text-white ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'} animate-fade-in`}>
            {toast.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        )}

        {projectToDelete && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100]">
            <div className="bg-[#0a1929] p-8 rounded-2xl shadow-2xl max-w-sm w-full mx-4 border border-white/10 animate-luxury-enter">
              <h3 className="text-xl font-bold text-white mb-2">Eliminar Proyecto</h3>
              <p className="text-gray-400 mb-6 text-sm">¿Estás seguro de que deseas eliminar este proyecto? Esta acción no se puede deshacer y se borrará de la base de datos.</p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setProjectToDelete(null)} className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors">Cancelar</button>
                <button onClick={confirmDelete} className="px-6 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-lg shadow-red-600/20">Eliminar</button>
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
            isUploading={isUploading}
            handleImageUpload={handleImageUpload}
            removeGalleryImage={removeGalleryImage}
            onCancel={handleBackToDashboard}
          />
        ) : (
          <AdminDashboard 
            projects={projects}
            onNewProject={handleCreateNew}
            onEditProject={handleEdit}
            onDuplicateProject={handleDuplicate}
            onDeleteProject={setProjectToDelete}
            onReorder={handleDragEnd}
          />
        )}
      </div>
    </div>
  );
};

export default Admin;
