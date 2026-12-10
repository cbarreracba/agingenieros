<?php
session_start();

// CONFIGURACIÓN (Misma que api.php)
$host = "localhost";
$user = "l0070680_agplus";
$password = "mewaweGO81";
$dbname = "l0070680_agplus";

// Conexión
$conn = new mysqli($host, $user, $password, $dbname);
if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}
$conn->set_charset("utf8");

// Crear tabla si no existe
$table_sql = "CREATE TABLE IF NOT EXISTS projects (
    id VARCHAR(255) PRIMARY KEY,
    content LONGTEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";
$conn->query($table_sql);

// AUTH
$error = "";
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['login'])) {
    if ($_POST['password'] === 'chelito2026#') {
        $_SESSION['logged_in'] = true;
    } else {
        $error = "Contraseña incorrecta";
    }
}

if (isset($_GET['logout'])) {
    session_destroy();
    header("Location: admin.php");
    exit();
}

if (!isset($_SESSION['logged_in'])) {
?>
<!DOCTYPE html>
<html lang="es" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Admin - AG+</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
    <script>
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "primary": "#0a1929",
              "accent": "#C5B358",
              "surface-dark": "#132f4c",
            }
          }
        }
      }
    </script>
    <style>
        body { background-color: #0a1929; color: #f3f4f6; }
        .glass-panel {
            background: rgba(19, 47, 76, 0.7);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(197, 179, 88, 0.1);
        }
    </style>
</head>
<body class="flex items-center justify-center h-screen font-sans selection:bg-accent selection:text-primary relative overflow-hidden">
    <!-- Background Glow -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10"></div>

    <div class="glass-panel p-10 rounded-2xl shadow-2xl max-w-sm w-full border border-white/10 relative z-10">
        <div class="flex justify-center mb-6">
            <div class="w-16 h-16 rounded-full border border-accent/30 flex items-center justify-center bg-primary/50">
                <span class="material-icons text-accent text-3xl">architecture</span>
            </div>
        </div>
        <h1 class="text-3xl text-white mb-2 text-center font-bold tracking-tight">AG<span class="text-accent">+</span></h1>
        <p class="text-center text-gray-400 text-sm mb-8 uppercase tracking-widest">Admin Panel</p>
        
        <?php if($error): ?>
            <div class="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm text-center flex items-center justify-center gap-2">
                <span class="material-icons text-sm">error_outline</span> <?php echo $error; ?>
            </div>
        <?php endif; ?>
        
        <form method="POST">
            <div class="relative mb-6">
                <span class="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">lock</span>
                <input type="password" name="password" placeholder="Contraseña de acceso" class="w-full pl-12 pr-4 py-3 bg-primary/60 text-white rounded-lg border border-white/10 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder-gray-500">
            </div>
            <button type="submit" name="login" class="w-full bg-accent hover:bg-yellow-500 text-primary font-bold py-3 rounded-lg transition-all shadow-lg shadow-accent/20 flex justify-center items-center gap-2">
                Ingresar <span class="material-icons text-sm">arrow_forward</span>
            </button>
        </form>
    </div>
</body>
</html>
<?php
    exit();
}

// HANDLE UPLOAD
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['file'])) {
    header('Content-Type: application/json');
    $uploadDir = 'uploads/';
    if (!file_exists($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }
    
    $fileName = time() . '_' . preg_replace("/[^a-zA-Z0-9.]/", "", basename($_FILES['file']['name']));
    $targetFilePath = $uploadDir . $fileName;
    
    $check = getimagesize($_FILES['file']['tmp_name']);
    if($check !== false) {
        if(move_uploaded_file($_FILES['file']['tmp_name'], $targetFilePath)) {
            echo json_encode(['success' => true, 'url' => '/' . $targetFilePath]);
        } else {
            echo json_encode(['success' => false, 'error' => 'Error al guardar el archivo.']);
        }
    } else {
        echo json_encode(['success' => false, 'error' => 'El archivo no es una imagen válida.']);
    }
    exit;
}

// HANDLE ACTIONS
$message = "";

// DELETE
if (isset($_GET['delete'])) {
    $id = $conn->real_escape_string($_GET['delete']);
    $conn->query("DELETE FROM projects WHERE id='$id'");
    $message = "Proyecto eliminado.";
}

// SAVE / UPDATE
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['save'])) {
    $id = $_POST['id'];
    // Construir objeto JSON
    $project = [
        'id' => $id,
        'slug' => $_POST['slug'],
        'title' => $_POST['title'],
        'subtitle' => $_POST['subtitle'],
        'category' => $_POST['category'],
        'role' => $_POST['role'],
        'status' => $_POST['status'],
        'description' => $_POST['description'],
        'fullDescription' => $_POST['fullDescription'],
        'image' => $_POST['image'],
        'gallery' => array_filter(explode("\n", $_POST['gallery'])), // Split lines
        'challenge' => $_POST['challenge'],
        'approach' => $_POST['approach'],
        'specs' => [
            'location' => $_POST['location'],
            'year' => $_POST['year'],
            'surface' => $_POST['surface'],
            'client' => $_POST['client'],
            'services' => array_filter(explode("\n", $_POST['services']))
        ],
        'highlighted' => isset($_POST['highlighted']),
        'confidential' => isset($_POST['confidential']),
        'visible' => isset($_POST['visible']),
        'createdAt' => !empty($_POST['createdAt']) ? $_POST['createdAt'] : date('c')
    ];

    $json_content = json_encode($project, JSON_UNESCAPED_UNICODE);
    $id_safe = $conn->real_escape_string($id);
    $content_safe = $conn->real_escape_string($json_content);

    $sql = "INSERT INTO projects (id, content) VALUES ('$id_safe', '$content_safe') 
            ON DUPLICATE KEY UPDATE content='$content_safe'";
    
    if ($conn->query($sql)) {
        $message = "Proyecto guardado correctamente.";
    } else {
        $message = "Error al guardar: " . $conn->error;
    }
}

// FETCH ALL
$result = $conn->query("SELECT content FROM projects ORDER BY created_at DESC");
$projects = [];
while($row = $result->fetch_assoc()) {
    $projects[] = json_decode($row['content'], true);
}

// EDIT MODE
$editProject = null;
if (isset($_GET['edit'])) {
    foreach ($projects as $p) {
        if ($p['id'] === $_GET['edit']) {
            $editProject = $p;
            break;
        }
    }
}

?>
<!DOCTYPE html>
<html lang="es" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Panel de Control - AG+</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
    <script>
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "primary": "#0a1929",
              "accent": "#C5B358",
              "surface-dark": "#132f4c",
            }
          }
        }
      }
    </script>
    <style>
        body { background-color: #0a1929; color: #f3f4f6; }
        .glass-panel {
            background: rgba(19, 47, 76, 0.7);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(197, 179, 88, 0.1);
        }
        input, select, textarea {
            background-color: rgba(10, 25, 41, 0.8) !important;
            border-color: rgba(197, 179, 88, 0.3) !important;
            color: white !important;
        }
        input:focus, select:focus, textarea:focus {
            outline: none;
            border-color: #C5B358 !important;
            box-shadow: 0 0 0 1px #C5B358 !important;
        }
        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0a1929; }
        ::-webkit-scrollbar-thumb { background: #132f4c; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #C5B358; }
        
        .smooth-transition { transition: all 0.2s ease-in-out; }
    </style>
</head>
<body class="min-h-screen font-sans selection:bg-accent selection:text-primary bg-[#0a1929] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#132f4c] via-[#0a1929] to-[#0a1929]">
    <!-- Loading Overlay -->
    <div id="loadingOverlay" class="fixed inset-0 bg-primary/90 backdrop-blur-sm z-[200] hidden flex-col items-center justify-center transition-opacity duration-300 opacity-0">
        <div class="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mb-4"></div>
        <p class="text-white font-bold text-lg tracking-wider animate-pulse" id="loadingText">Procesando...</p>
    </div>

    <nav class="glass-panel sticky top-0 z-50 px-6 py-4 shadow-lg border-b border-accent/10">
        <div class="container mx-auto flex justify-between items-center">
            <div class="flex items-center gap-2">
                <span class="material-icons text-accent">architecture</span>
                <h1 class="text-xl font-bold tracking-tight text-white">AG<span class="text-accent">+</span> <span class="text-sm font-normal text-gray-400 ml-2">Admin Panel</span></h1>
            </div>
            <div class="flex items-center gap-4">
                <a href="/" target="_blank" class="text-sm text-gray-300 hover:text-accent flex items-center gap-1 transition-colors"><span class="material-icons text-sm">open_in_new</span> Ver Sitio</a>
                <a href="?logout=true" class="bg-red-500/10 text-red-400 border border-red-500/20 px-4 py-2 rounded text-sm hover:bg-red-500 hover:text-white transition-all">Cerrar Sesión</a>
            </div>
        </div>
    </nav>

    <div class="container mx-auto p-6 mt-4">
        <?php if($message): ?>
            <div id="toast" class="fixed bottom-6 right-6 bg-accent text-primary px-6 py-3 rounded shadow-lg font-bold flex items-center gap-2 animate-bounce z-50">
                <span class="material-icons">check_circle</span>
                <?php echo $message; ?>
            </div>
            <script>setTimeout(() => document.getElementById('toast').style.display = 'none', 4000);</script>
        <?php endif; ?>

        <!-- Image Selector Modal -->
        <div id="imageSelectorModal" class="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] hidden flex items-center justify-center p-4 opacity-0 transition-opacity duration-300">
            <div class="glass-panel w-full max-w-4xl max-h-[90vh] rounded-xl shadow-2xl flex flex-col border border-white/10 transform scale-95 transition-transform duration-300" id="imageSelectorContent">
                <div class="flex justify-between items-center p-4 border-b border-white/10">
                    <h3 class="text-lg font-bold text-white flex items-center gap-2">
                        <span class="material-icons text-accent">photo_library</span> 
                        <span id="imageSelectorTitle">Seleccionar Imagen</span>
                    </h3>
                    <button type="button" onclick="closeImageSelector()" class="text-gray-400 hover:text-white transition-colors">
                        <span class="material-icons">close</span>
                    </button>
                </div>
                
                <div class="p-4 border-b border-white/10 bg-primary/50">
                    <div class="flex gap-2">
                        <input type="text" id="imageSearchInput" placeholder="Buscar por URL o nombre..." class="w-full border p-2 rounded-lg text-sm bg-surface-dark border-white/10" oninput="filterImages()">
                        <button type="button" onclick="document.getElementById('imageSearchInput').value=''; filterImages();" class="px-3 py-2 bg-surface-dark border border-white/10 rounded-lg hover:bg-white/5 transition-colors">
                            <span class="material-icons text-sm text-gray-400">clear</span>
                        </button>
                    </div>
                </div>

                <div class="p-4 overflow-y-auto flex-1 custom-scrollbar">
                    <div id="imageGrid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        <!-- Images will be injected here -->
                    </div>
                    <div id="noImagesMsg" class="hidden text-center py-10 text-gray-500">
                        <span class="material-icons text-4xl mb-2 opacity-50">image_not_supported</span>
                        <p>No se encontraron imágenes.</p>
                    </div>
                </div>

                <div class="p-4 border-t border-white/10 flex justify-between items-center bg-primary/50 rounded-b-xl">
                    <div class="text-sm text-gray-400">
                        <span id="selectedCount">0</span> seleccionadas
                    </div>
                    <div class="flex gap-2">
                        <button type="button" onclick="closeImageSelector()" class="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-sm">Cancelar</button>
                        <button type="button" onclick="confirmImageSelection()" class="px-4 py-2 bg-accent text-primary font-bold rounded-lg hover:bg-yellow-500 transition-colors text-sm shadow-lg shadow-accent/20">Confirmar</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <!-- LISTA -->
            <div class="lg:col-span-4 glass-panel p-6 rounded-xl shadow-xl h-fit max-h-[85vh] flex flex-col">
                <div class="flex justify-between items-center mb-4">
                    <h2 class="text-lg font-bold text-white flex items-center gap-2"><span class="material-icons text-accent">view_list</span> Proyectos</h2>
                    <a href="admin.php" class="bg-accent/10 text-accent border border-accent/30 px-3 py-1.5 rounded text-sm hover:bg-accent hover:text-primary transition-colors flex items-center gap-1">
                        <span class="material-icons text-sm">add</span> Nuevo
                    </a>
                </div>
                <div class="mb-4 relative">
                    <span class="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">search</span>
                    <input type="text" id="projectSearch" placeholder="Buscar proyecto..." class="w-full bg-surface-dark border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white" onkeyup="filterProjects()">
                </div>
                <div class="space-y-3 overflow-y-auto pr-2 flex-1 custom-scrollbar" id="projectListContainer">
                    <?php foreach($projects as $p): ?>
                        <div class="project-item border border-white/5 bg-primary/40 p-4 rounded-lg flex justify-between items-center hover:border-accent/30 transition-colors group <?php echo ($editProject && $editProject['id'] === $p['id']) ? 'border-accent/50 bg-accent/5' : ''; ?>" data-title="<?php echo strtolower(htmlspecialchars($p['title'])); ?>">
                            <div class="overflow-hidden">
                                <p class="font-bold text-gray-100 truncate" title="<?php echo htmlspecialchars($p['title']); ?>"><?php echo htmlspecialchars($p['title']); ?></p>
                                <div class="flex items-center gap-2 mt-1">
                                    <span class="text-[10px] uppercase tracking-wider bg-surface-dark px-2 py-0.5 rounded text-accent"><?php echo htmlspecialchars($p['category']); ?></span>
                                    <?php if(!($p['visible'] ?? true)): ?><span class="material-icons text-[14px] text-gray-500" title="Oculto">visibility_off</span><?php endif; ?>
                                </div>
                            </div>
                            <div class="flex gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                <a href="?edit=<?php echo $p['id']; ?>" class="p-1.5 text-blue-400 hover:bg-blue-400/10 rounded transition-colors"><span class="material-icons text-sm">edit</span></a>
                                <a href="?delete=<?php echo $p['id']; ?>" onclick="return confirm('¿Eliminar definitivamente este proyecto?')" class="p-1.5 text-red-400 hover:bg-red-400/10 rounded transition-colors"><span class="material-icons text-sm">delete</span></a>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- FORMULARIO -->
            <div class="lg:col-span-8 glass-panel p-0 rounded-xl shadow-xl flex flex-col h-fit max-h-[85vh] overflow-hidden">
                <div class="p-6 border-b border-white/10 bg-primary/60 flex justify-between items-center sticky top-0 z-10 backdrop-blur-md">
                    <h2 class="text-xl font-bold text-white flex items-center gap-2 truncate">
                        <span class="material-icons text-accent"><?php echo $editProject ? 'edit_note' : 'add_circle'; ?></span>
                        <span class="truncate"><?php echo $editProject ? 'Editar: <span class="text-accent font-normal">'.htmlspecialchars($editProject['title']).'</span>' : 'Crear Nuevo Proyecto'; ?></span>
                    </h2>
                    <div class="flex gap-3 shrink-0">
                        <button type="button" onclick="submitForm()" class="bg-accent hover:bg-yellow-500 text-primary font-bold py-2 px-6 rounded-lg transition-all shadow-lg shadow-accent/20 flex items-center gap-2 text-sm">
                            <span class="material-icons text-sm">save</span> Guardar
                        </button>
                    </div>
                </div>
                
                <div class="p-6 overflow-y-auto custom-scrollbar flex-1">
                <form method="POST" id="projectForm" class="space-y-8">
                    <input type="hidden" name="save" value="true">
                    <input type="hidden" name="createdAt" value="<?php echo $editProject['createdAt'] ?? ''; ?>">
                    
                    <!-- SECCIÓN GENERAL -->
                    <div class="space-y-6">
                        <h3 class="text-lg font-bold text-white border-b border-white/10 pb-2 flex items-center gap-2"><span class="material-icons text-accent">info</span> Información General</h3>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">ID (Único)</label>
                                <input type="text" name="id" value="<?php echo $editProject['id'] ?? uniqid('proj_'); ?>" class="w-full border p-3 rounded-lg bg-surface-dark/50" required <?php echo $editProject ? 'readonly' : ''; ?>>
                                <p class="text-[10px] text-gray-500 mt-1">Identificador interno. No se puede cambiar.</p>
                            </div>
                        <div>
                            <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">Slug (URL)</label>
                            <input type="text" name="slug" value="<?php echo $editProject['slug'] ?? ''; ?>" class="w-full border p-3 rounded-lg" required placeholder="ej: nombre-del-proyecto">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">Título</label>
                            <input type="text" name="title" value="<?php echo $editProject['title'] ?? ''; ?>" class="w-full border p-3 rounded-lg" required>
                        </div>
                        <div>
                            <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">Subtítulo</label>
                            <input type="text" name="subtitle" value="<?php echo $editProject['subtitle'] ?? ''; ?>" class="w-full border p-3 rounded-lg">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">Categoría</label>
                            <select name="category" class="w-full border p-3 rounded-lg">
                                <?php 
                                $cats = ["INFRAESTRUCTURA", "CORPORATIVO", "INDUSTRIAL", "PATRIMONIO", "RESIDENCIAL"];
                                foreach($cats as $c) {
                                    $sel = ($editProject['category'] ?? '') === $c ? 'selected' : '';
                                    echo "<option value='$c' $sel>$c</option>";
                                }
                                ?>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">Rol de AG+</label>
                            <input type="text" name="role" value="<?php echo $editProject['role'] ?? ''; ?>" class="w-full border p-3 rounded-lg" placeholder="Ej: Dirección Técnica">
                        </div>
                        <div>
                            <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">Estado</label>
                            <input type="text" name="status" value="<?php echo $editProject['status'] ?? 'Finalizado'; ?>" class="w-full border p-3 rounded-lg">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">Descripción Corta</label>
                            <textarea name="description" class="w-full border p-3 rounded-lg" rows="3" placeholder="Resumen para la tarjeta..."><?php echo $editProject['description'] ?? ''; ?></textarea>
                        </div>
                        <div>
                            <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">Descripción Completa</label>
                            <textarea name="fullDescription" class="w-full border p-3 rounded-lg" rows="3" placeholder="Detalle completo del proyecto..."><?php echo $editProject['fullDescription'] ?? ''; ?></textarea>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">El Desafío</label>
                            <textarea name="challenge" class="w-full border p-3 rounded-lg" rows="3"><?php echo $editProject['challenge'] ?? ''; ?></textarea>
                        </div>
                        <div>
                            <label class="block text-xs uppercase tracking-wider text-gray-400 mb-2">Nuestro Enfoque</label>
                            <textarea name="approach" class="w-full border p-3 rounded-lg" rows="3"><?php echo $editProject['approach'] ?? ''; ?></textarea>
                        </div>
                    </div>

                    <!-- SECCIÓN IMÁGENES -->
                    <div class="space-y-6">
                        <h3 class="text-lg font-bold text-white border-b border-white/10 pb-2 flex items-center gap-2"><span class="material-icons text-accent">image</span> Multimedia</h3>
                        
                        <div class="bg-surface-dark/30 p-5 rounded-xl border border-white/5">
                            <label class="block text-sm font-semibold text-gray-300 mb-4">Imagen de Portada</label>
                            <div class="flex flex-col md:flex-row gap-6 items-start">
                                <div class="relative group cursor-pointer shrink-0 w-full md:w-48 aspect-video md:aspect-square flex justify-center bg-black/50 rounded-xl overflow-hidden border border-white/10 shadow-lg" onclick="openImageSelector('main')">
                                    <img id="imgPreview" src="<?php echo $editProject['image'] ?? 'https://via.placeholder.com/300?text=Sin+Imagen'; ?>" class="w-full h-full object-cover smooth-transition group-hover:opacity-50" onerror="this.src='https://via.placeholder.com/300?text=Error'">
                                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 smooth-transition bg-black/40">
                                        <span class="material-icons text-white text-3xl drop-shadow-lg">edit</span>
                                    </div>
                                </div>
                                
                                <div class="flex-1 w-full space-y-4">
                                    <div class="flex flex-col sm:flex-row gap-3">
                                        <button type="button" onclick="document.getElementById('mainImageUpload').click()" class="flex-1 bg-accent hover:bg-yellow-500 text-primary font-bold py-3 px-4 rounded-lg smooth-transition flex items-center justify-center gap-2 shadow-lg shadow-accent/20">
                                            <span class="material-icons">cloud_upload</span> Subir desde PC
                                        </button>
                                        <input type="file" id="mainImageUpload" class="hidden" accept="image/*" onchange="uploadImage(this, 'main')">
                                        
                                        <button type="button" onclick="openImageSelector('main')" class="flex-1 bg-surface-dark hover:bg-white/10 text-white py-3 px-4 rounded-lg border border-white/10 smooth-transition flex items-center justify-center gap-2">
                                            <span class="material-icons">photo_library</span> Elegir Existente
                                        </button>
                                    </div>
                                    
                                    <div>
                                        <label class="block text-[10px] uppercase tracking-wider text-gray-500 mb-1">O pegar URL directamente</label>
                                        <input type="text" id="imageUrl" name="image" value="<?php echo $editProject['image'] ?? ''; ?>" class="w-full border p-2.5 rounded-lg text-sm bg-primary/50" placeholder="https://..." oninput="updateMainImagePreview()">
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="bg-surface-dark/30 p-5 rounded-xl border border-white/5">
                            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                                <label class="block text-sm font-semibold text-gray-300">Galería de Imágenes</label>
                                <div class="flex gap-2 w-full sm:w-auto">
                                    <button type="button" onclick="document.getElementById('galleryImageUpload').click()" class="flex-1 sm:flex-none bg-accent hover:bg-yellow-500 text-primary font-bold px-4 py-2 rounded-lg smooth-transition flex items-center justify-center gap-1 shadow-lg shadow-accent/20 text-sm">
                                        <span class="material-icons text-[18px]">add_photo_alternate</span> Subir Varias
                                    </button>
                                    <input type="file" id="galleryImageUpload" class="hidden" accept="image/*" multiple onchange="uploadImage(this, 'gallery')">
                                    
                                    <button type="button" onclick="openImageSelector('gallery')" class="flex-1 sm:flex-none bg-surface-dark hover:bg-white/10 text-white px-4 py-2 rounded-lg border border-white/10 smooth-transition flex items-center justify-center gap-1 text-sm">
                                        <span class="material-icons text-[18px]">library_add</span> Elegir
                                    </button>
                                </div>
                            </div>
                            
                            <textarea id="galleryInput" name="gallery" class="hidden w-full border p-3 rounded-lg font-mono text-sm" rows="4"><?php echo isset($editProject['gallery']) ? implode("\n", $editProject['gallery']) : ''; ?></textarea>
                            
                            <!-- Gallery Preview -->
                            <div id="galleryPreviewContainer" class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 p-4 bg-black/20 rounded-lg border border-white/5 min-h-[120px]">
                                <!-- Previews will be injected here by JS -->
                            </div>
                            <div id="emptyGalleryMsg" class="text-center text-gray-500 text-sm py-8 hidden bg-black/20 rounded-lg border border-white/5 border-dashed">
                                <span class="material-icons text-4xl mb-2 opacity-50">collections</span><br>
                                No hay imágenes en la galería.<br>Sube nuevas fotos o selecciona de las existentes.
                            </div>
                        </div>
                    </div>

                    <div class="border-t border-white/10 pt-6 mt-6">
                        <h3 class="text-sm uppercase tracking-wider text-accent mb-4 font-bold flex items-center gap-2"><span class="material-icons">fact_check</span> Especificaciones Técnicas</h3>
                        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                                <label class="block text-xs text-gray-400 mb-1">Ubicación</label>
                                <input type="text" name="location" value="<?php echo $editProject['specs']['location'] ?? ''; ?>" class="w-full border p-2 rounded">
                            </div>
                            <div>
                                <label class="block text-xs text-gray-400 mb-1">Año</label>
                                <input type="text" name="year" value="<?php echo $editProject['specs']['year'] ?? ''; ?>" class="w-full border p-2 rounded">
                            </div>
                            <div>
                                <label class="block text-xs text-gray-400 mb-1">Superficie</label>
                                <input type="text" name="surface" value="<?php echo $editProject['specs']['surface'] ?? ''; ?>" class="w-full border p-2 rounded">
                            </div>
                            <div>
                                <label class="block text-xs text-gray-400 mb-1">Cliente</label>
                                <input type="text" name="client" value="<?php echo $editProject['specs']['client'] ?? ''; ?>" class="w-full border p-2 rounded">
                            </div>
                        </div>
                        <div class="mt-4">
                            <label class="block text-xs text-gray-400 mb-1">Servicios (Uno por línea)</label>
                            <textarea name="services" class="w-full border p-2 rounded" rows="3"><?php echo isset($editProject['specs']['services']) ? implode("\n", $editProject['specs']['services']) : ''; ?></textarea>
                        </div>
                    </div>

                    <div class="flex flex-wrap gap-6 mt-6 bg-primary/30 p-4 rounded-lg border border-white/5">
                        <label class="flex items-center gap-2 cursor-pointer group">
                            <input type="checkbox" name="visible" <?php echo ($editProject['visible'] ?? true) ? 'checked' : ''; ?> class="w-5 h-5 accent-accent cursor-pointer"> 
                            <span class="text-sm group-hover:text-white transition-colors">Visible en el sitio</span>
                        </label>
                        <label class="flex items-center gap-2 cursor-pointer group">
                            <input type="checkbox" name="highlighted" <?php echo ($editProject['highlighted'] ?? false) ? 'checked' : ''; ?> class="w-5 h-5 accent-accent cursor-pointer"> 
                            <span class="text-sm group-hover:text-white transition-colors">Destacado (Home)</span>
                        </label>
                        <label class="flex items-center gap-2 cursor-pointer group">
                            <input type="checkbox" name="confidential" <?php echo ($editProject['confidential'] ?? false) ? 'checked' : ''; ?> class="w-5 h-5 accent-accent cursor-pointer"> 
                            <span class="text-sm group-hover:text-white transition-colors">Confidencial</span>
                        </label>
                    </div>

                    </div> <!-- End of form sections -->
                </form>
                </div> <!-- End of scrollable form area -->
            </div>
        </div>
    </div>

    <script>
        // --- Image Manager Logic ---
        
        // Extract all unique images from existing projects to populate the selector
        const allProjects = <?php echo json_encode($projects); ?>;
        let availableImages = new Set();
        
        allProjects.forEach(p => {
            if (p.image) availableImages.add(p.image);
            if (p.gallery && Array.isArray(p.gallery)) {
                p.gallery.forEach(img => {
                    if (img.trim()) availableImages.add(img.trim());
                });
            }
        });
        
        const imageArray = Array.from(availableImages);
        
        // State
        let currentTarget = null; // 'main' or 'gallery'
        let selectedImages = [];
        
        // DOM Elements
        const modal = document.getElementById('imageSelectorModal');
        const modalContent = document.getElementById('imageSelectorContent');
        const imageGrid = document.getElementById('imageGrid');
        const searchInput = document.getElementById('imageSearchInput');
        const noImagesMsg = document.getElementById('noImagesMsg');
        const selectedCountEl = document.getElementById('selectedCount');
        const titleEl = document.getElementById('imageSelectorTitle');
        
        function updateMainImagePreview() {
            const url = document.getElementById('imageUrl').value;
            document.getElementById('imgPreview').src = url || 'https://via.placeholder.com/150?text=Sin+Imagen';
        }
        
        function updateGalleryPreview() {
            const container = document.getElementById('galleryPreviewContainer');
            const emptyMsg = document.getElementById('emptyGalleryMsg');
            const urls = document.getElementById('galleryInput').value.split('\n').filter(url => url.trim() !== '');
            
            container.innerHTML = '';
            
            if (urls.length === 0) {
                emptyMsg.classList.remove('hidden');
                container.classList.add('hidden');
            } else {
                emptyMsg.classList.add('hidden');
                container.classList.remove('hidden');
                
                urls.forEach((url, index) => {
                    const div = document.createElement('div');
                    div.className = 'relative group aspect-square rounded-lg overflow-hidden border border-white/10 bg-surface-dark shadow-md smooth-transition hover:scale-105 hover:z-10';
                    
                    const img = document.createElement('img');
                    img.src = url.trim();
                    img.className = 'w-full h-full object-cover';
                    img.loading = 'lazy';
                    img.onerror = function() { this.src = 'https://via.placeholder.com/150?text=Error'; };
                    
                    const removeBtn = document.createElement('button');
                    removeBtn.type = 'button';
                    removeBtn.className = 'absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 smooth-transition hover:bg-red-600 shadow-lg transform scale-90 hover:scale-100';
                    removeBtn.innerHTML = '<span class="material-icons text-[14px]">delete</span>';
                    removeBtn.onclick = () => removeGalleryImage(index);
                    
                    div.appendChild(img);
                    div.appendChild(removeBtn);
                    container.appendChild(div);
                });
            }
        }
        
        function removeGalleryImage(index) {
            const input = document.getElementById('galleryInput');
            let urls = input.value.split('\n').filter(url => url.trim() !== '');
            urls.splice(index, 1);
            input.value = urls.join('\n');
            updateGalleryPreview();
        }
        
        function openImageSelector(target) {
            currentTarget = target;
            selectedImages = [];
            
            // Set title and multi-select behavior
            if (target === 'main') {
                titleEl.textContent = 'Seleccionar Imagen Principal';
                const currentMain = document.getElementById('imageUrl').value;
                if (currentMain) selectedImages = [currentMain];
            } else {
                titleEl.textContent = 'Seleccionar Imágenes para Galería';
                const currentGallery = document.getElementById('galleryInput').value.split('\n').filter(url => url.trim() !== '');
                selectedImages = [...currentGallery];
            }
            
            renderImageGrid();
            updateSelectionCount();
            
            // Show modal with animation
            modal.classList.remove('hidden');
            // Trigger reflow
            void modal.offsetWidth;
            modal.classList.remove('opacity-0');
            modalContent.classList.remove('scale-95');
        }
        
        function closeImageSelector() {
            modal.classList.add('opacity-0');
            modalContent.classList.add('scale-95');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }
        
        function toggleImageSelection(url) {
            if (currentTarget === 'main') {
                selectedImages = [url]; // Single select
                renderImageGrid(); // Re-render to show only one selected
            } else {
                const index = selectedImages.indexOf(url);
                if (index > -1) {
                    selectedImages.splice(index, 1);
                } else {
                    selectedImages.push(url);
                }
                // Just toggle class for performance instead of full re-render
                const card = document.getElementById(`img-card-${btoa(url).replace(/=/g, '')}`);
                if (card) {
                    const checkmark = card.querySelector('.checkmark');
                    if (index > -1) {
                        card.classList.remove('ring-2', 'ring-accent');
                        checkmark.classList.add('hidden');
                    } else {
                        card.classList.add('ring-2', 'ring-accent');
                        checkmark.classList.remove('hidden');
                    }
                }
            }
            updateSelectionCount();
        }
        
        function updateSelectionCount() {
            selectedCountEl.textContent = selectedImages.length;
        }
        
        function filterImages() {
            renderImageGrid(searchInput.value.toLowerCase());
        }
        
        function renderImageGrid(filter = '') {
            imageGrid.innerHTML = '';
            
            const filteredImages = imageArray.filter(url => url.toLowerCase().includes(filter));
            
            if (filteredImages.length === 0) {
                noImagesMsg.classList.remove('hidden');
            } else {
                noImagesMsg.classList.add('hidden');
                
                filteredImages.forEach(url => {
                    const isSelected = selectedImages.includes(url);
                    const safeId = btoa(url).replace(/=/g, '');
                    
                    const div = document.createElement('div');
                    div.id = `img-card-${safeId}`;
                    div.className = `relative aspect-square rounded-lg overflow-hidden cursor-pointer border border-white/10 hover:border-accent/50 transition-all group ${isSelected ? 'ring-2 ring-accent' : ''}`;
                    div.onclick = () => toggleImageSelection(url);
                    
                    const img = document.createElement('img');
                    img.src = url;
                    img.className = 'w-full h-full object-cover bg-surface-dark';
                    img.loading = 'lazy';
                    img.onerror = function() { this.src = 'https://via.placeholder.com/150?text=Error'; };
                    
                    const overlay = document.createElement('div');
                    overlay.className = 'absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center';
                    
                    const checkmark = document.createElement('div');
                    checkmark.className = `checkmark absolute top-2 right-2 bg-accent text-primary rounded-full p-0.5 shadow-lg ${isSelected ? '' : 'hidden'}`;
                    checkmark.innerHTML = '<span class="material-icons text-[16px]">check</span>';
                    
                    const urlLabel = document.createElement('div');
                    urlLabel.className = 'absolute bottom-0 left-0 right-0 bg-black/80 text-[10px] text-gray-300 p-1 truncate px-2 opacity-0 group-hover:opacity-100 transition-opacity';
                    urlLabel.textContent = url.split('/').pop() || url;
                    
                    div.appendChild(img);
                    div.appendChild(overlay);
                    div.appendChild(checkmark);
                    div.appendChild(urlLabel);
                    imageGrid.appendChild(div);
                });
            }
        }
        
        function confirmImageSelection() {
            if (currentTarget === 'main') {
                if (selectedImages.length > 0) {
                    document.getElementById('imageUrl').value = selectedImages[0];
                    updateMainImagePreview();
                }
            } else {
                document.getElementById('galleryInput').value = selectedImages.join('\n');
                updateGalleryPreview();
            }
            closeImageSelector();
        }
        
        async function uploadImage(input, target) {
            if (!input.files || input.files.length === 0) return;
            
            const files = Array.from(input.files);
            const originalText = target === 'main' ? document.getElementById('mainUploadText').textContent : '';
            
            if (target === 'main') {
                document.getElementById('mainUploadText').innerHTML = '<span class="animate-pulse text-accent">Subiendo...</span>';
            } else {
                // Show a toast for gallery upload start
                const toast = document.createElement('div');
                toast.className = 'fixed bottom-6 right-6 bg-surface-dark text-white px-6 py-3 rounded shadow-lg border border-white/10 z-50 flex items-center gap-2';
                toast.innerHTML = '<span class="material-icons animate-spin text-accent">sync</span> Subiendo ' + files.length + ' imagen(es)...';
                document.body.appendChild(toast);
                setTimeout(() => toast.remove(), 3000);
            }
            
            for (const file of files) {
                const formData = new FormData();
                formData.append('file', file);
                
                try {
                    const response = await fetch('admin.php', {
                        method: 'POST',
                        body: formData
                    });
                    
                    const result = await response.json();
                    
                    if (result.success) {
                        if (target === 'main') {
                            document.getElementById('imageUrl').value = result.url;
                            updateMainImagePreview();
                        } else {
                            const inputEl = document.getElementById('galleryInput');
                            let urls = inputEl.value.split('\n').filter(url => url.trim() !== '');
                            urls.push(result.url);
                            inputEl.value = urls.join('\n');
                            updateGalleryPreview();
                        }
                    } else {
                        alert(result.error || 'Error al subir la imagen.');
                    }
                } catch (error) {
                    console.error('Error:', error);
                    alert('Error de conexión al subir la imagen.');
                }
            }
            
            if (target === 'main') {
                document.getElementById('mainUploadText').textContent = 'Subir imagen desde tu PC';
            }
            input.value = ''; // Reset input
        }
        
        function filterProjects() {
            const term = document.getElementById('projectSearch').value.toLowerCase();
            const items = document.querySelectorAll('.project-item');
            items.forEach(item => {
                if (item.dataset.title.includes(term)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        }

        function submitForm() {
            const overlay = document.getElementById('loadingOverlay');
            overlay.classList.remove('hidden');
            // Trigger reflow
            void overlay.offsetWidth;
            overlay.classList.remove('opacity-0');
            
            // Allow UI to update before submitting
            setTimeout(() => {
                document.getElementById('projectForm').submit();
            }, 100);
        }

        // Initialize previews on load
        document.addEventListener('DOMContentLoaded', () => {
            updateMainImagePreview();
            updateGalleryPreview();
        });
    </script>
</body>
</html>
