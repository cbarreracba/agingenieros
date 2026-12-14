<?php
declare(strict_types=1);

const AG_SITE = 'https://agmas.com.ar';
const AG_DEFAULT_OG = AG_SITE . '/assets/og/agmas-og.jpg';

function ag_esc(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function ag_json(array $data): string {
    return json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) ?: '{}';
}

function ag_organization_schema(): array {
    return [
        '@context' => 'https://schema.org',
        '@type' => 'ProfessionalService',
        '@id' => AG_SITE . '/#organization',
        'name' => 'AG+ Ingenieros Asociados',
        'alternateName' => 'AG+',
        'url' => AG_SITE,
        'logo' => AG_SITE . '/assets/images/logo-schema.png',
        'image' => AG_DEFAULT_OG,
        'description' => 'Gerenciamiento, consultoría técnica, dirección de obra y auditoría de proyectos de construcción de alta complejidad en Argentina.',
        'email' => 'info@agmas.com.ar',
        'telephone' => '+541132353357',
        'address' => [
            '@type' => 'PostalAddress',
            'streetAddress' => 'Av. Alicia Moreau de Justo 1200, Piso 4',
            'addressLocality' => 'Ciudad Autónoma de Buenos Aires',
            'addressRegion' => 'CABA',
            'postalCode' => 'C1107',
            'addressCountry' => 'AR',
        ],
        'sameAs' => ['https://www.linkedin.com/company/ag-ingenieros-asociados/'],
        'areaServed' => ['@type' => 'Country', 'name' => 'Argentina'],
        'knowsAbout' => [
            'Gerenciamiento de obras',
            'Consultoría de ingeniería',
            'Dirección técnica de obra',
            'Auditoría de obras',
            'Gestión económica de proyectos',
            'Desarrollos inmobiliarios',
            'Construcción EPC',
        ],
        'employee' => [
            [
                '@type' => 'Person',
                'name' => 'Ariel Bevilacqua',
                'jobTitle' => 'Ingeniero en Construcciones — Gerenciamiento y Dirección de Obra',
                'telephone' => '+541122866129',
                'alumniOf' => ['@type' => 'CollegeOrUniversity', 'name' => 'Universidad Tecnológica Nacional, Córdoba'],
            ],
            [
                '@type' => 'Person',
                'name' => 'Gabriel Velásquez',
                'jobTitle' => 'Ingeniero Civil — Consultoría y Gestión Económica',
                'telephone' => '+541132353357',
                'alumniOf' => ['@type' => 'CollegeOrUniversity', 'name' => 'Universidad Nacional del Sur'],
            ],
        ],
        'contactPoint' => [
            [
                '@type' => 'ContactPoint',
                'contactType' => 'ventas',
                'telephone' => '+541132353357',
                'email' => 'info@agmas.com.ar',
                'availableLanguage' => ['es'],
                'areaServed' => 'AR',
            ],
        ],
    ];
}

function ag_render_semantic_fallback(array $meta, string $path, array $faqs = []): string {
    $h1 = ag_esc($meta['h1'] ?? $meta['title']);
    $desc = ag_esc($meta['description']);
    $faqHtml = '';
    if (!empty($faqs)) {
        $faqHtml .= '<h2>Preguntas frecuentes</h2><dl>';
        foreach ($faqs as $faq) {
            $faqHtml .= '<dt>' . ag_esc($faq['question']) . '</dt><dd>' . ag_esc($faq['answer']) . '</dd>';
        }
        $faqHtml .= '</dl>';
    }

    return '<div class="min-h-screen bg-[#071828] text-white px-6 py-24 max-w-4xl mx-auto">'
        . '<header class="mb-12"><a href="/" class="text-accent font-bold tracking-widest uppercase">AG+ Ingenieros Asociados</a></header>'
        . '<main>'
        . '<h1 class="text-4xl font-bold mb-6">' . $h1 . '</h1>'
        . '<p class="text-gray-300 text-lg mb-8">' . $desc . '</p>'
        . $faqHtml
        . '<nav aria-label="Enlaces principales" class="mt-12 flex flex-wrap gap-6 text-sm text-accent">'
        . '<a href="/">Inicio</a>'
        . '<a href="/gerenciamiento">Gerenciamiento y Consultoría</a>'
        . '<a href="/desarrollos">Desarrollos Inmobiliarios</a>'
        . '<a href="/construccion">Obras y Construcción</a>'
        . '<a href="/proyectos">Portfolio de Obras</a>'
        . '<a href="/capacidades">Capacidades</a>'
        . '<a href="/nosotros">Quiénes Somos</a>'
        . '<a href="/metodo">Método</a>'
        . '<a href="/socios">Socios Fundadores</a>'
        . '<a href="/contacto">Contacto</a>'
        . '</nav>'
        . '</main>'
        . '<footer class="mt-16 pt-8 border-t border-white/10 text-sm text-gray-400">'
        . '<p>Av. Alicia Moreau de Justo 1200, Piso 4, C1107 CABA, Argentina · info@agmas.com.ar · +54 11 3235-3357</p>'
        . '</footer>'
        . '</div>';
}

$rawUri = $_SERVER['REQUEST_URI'] ?? '/';
$path = parse_url($rawUri, PHP_URL_PATH);
if (!is_string($path) || $path === '') {
    $path = '/';
}
if (strpos($path, '/prueba') === 0) {
    $path = substr($path, 7) ?: '/';
}
if ($path !== '/') {
    $path = rtrim($path, '/') ?: '/';
}

$routes = [
    '/' => [
        'title' => 'AG+ Ingenieros | Gerenciamiento y Consultoría de Obras',
        'description' => 'Gerenciamos, auditamos y dirigimos obras de alta complejidad en Argentina. Más de 30 años en infraestructura, arquitectura y desarrollos.',
        'h1' => 'Gestión profesional en obras y proyectos',
        'image' => AG_DEFAULT_OG,
        'noindex' => false,
    ],
    '/gerenciamiento' => [
        'title' => 'Gerenciamiento y Consultoría de Obras en Argentina | AG+',
        'description' => 'Gerenciamos, auditamos y dirigimos obras de alta complejidad con trazabilidad técnica y económica en cada etapa. Primera instancia sin cargo.',
        'h1' => 'Gerenciamiento y consultoría de obras',
        'image' => AG_DEFAULT_OG,
        'noindex' => false,
        'service' => 'Gerenciamiento y Consultoría de Obras en Argentina',
        'faqs' => [
            [
                'question' => '¿Qué diferencia hay entre gerenciamiento de obra y dirección técnica tradicional?',
                'answer' => 'La dirección técnica tradicional controla el cumplimiento de planos y especificaciones. El gerenciamiento integral suma planificación de hitos, coordinación entre contratistas, control económico-financiero, seguimiento de certificaciones y reportes ejecutivos de desvíos para decidir con información objetiva.',
            ],
            [
                'question' => '¿Pueden intervenir para auditar una obra ya iniciada que presenta desvíos?',
                'answer' => 'Sí. Realizamos auditorías técnicas y económicas sobre obras en curso para relevar avance físico real, validar certificaciones, detectar brechas de plazo o costo y definir un plan de encauzamiento.',
            ],
            [
                'question' => '¿Qué incluye la primera instancia sin cargo?',
                'answer' => 'Una revisión inicial del proyecto, documentación disponible o estado de obra junto a los socios fundadores para evaluar viabilidad, alcance de intervención necesario y modalidad de trabajo acorde al caso.',
            ],
            [
                'question' => '¿En qué zonas de Argentina operan?',
                'answer' => 'Nuestra sede central está en Ciudad Autónoma de Buenos Aires, pero gerenciamos y auditamos proyectos en todo el país, con experiencia activa en Buenos Aires, Córdoba, Santa Fe y Neuquén.',
            ],
        ],
    ],
    '/desarrollos' => [
        'title' => 'Desarrollos Inmobiliarios y Factibilidad Técnica | AG+',
        'description' => 'Evaluamos locación, estudio de mercado, ecuación económica y ejecución EPC para desarrollos inmobiliarios propios, de terceros o en sociedad.',
        'h1' => 'Desarrollos inmobiliarios con ecuación comprobable',
        'image' => AG_DEFAULT_OG,
        'noindex' => false,
        'service' => 'Desarrollos Inmobiliarios y Factibilidad Técnica',
        'faqs' => [
            [
                'question' => '¿Trabajan solo desarrollos propios o también para terceros y en sociedad?',
                'answer' => 'Intervenimos bajo las tres modalidades: desarrollos integrales para comitentes privados, estructuración conjunta con propietarios de terrenos o inversores, y proyectos propios evaluados bajo la misma ecuación técnica y económica.',
            ],
            [
                'question' => '¿Qué define si un desarrollo inmobiliario es viable según la ecuación económica?',
                'answer' => 'Cruzamos capacidad constructiva normativa, precio de venta real de la zona, costo base cero (CBC), cronograma de desembolsos y flujo de ingresos. Si la ecuación no alcanza el margen objetivo dentro del horizonte de riesgo, el proyecto se recalibra antes de ejecutar.',
            ],
            [
                'question' => '¿Por qué ejecutan bajo modelo EPC dentro del desarrollo?',
                'answer' => 'Unificar ingeniería, compras y construcción (EPC) evita vacíos de responsabilidad entre estudio de arquitectura, contratistas y gerencia, permitiendo controlar presupuesto, plazos y calidad constructiva hasta la posventa.',
            ],
            [
                'question' => '¿Pueden evaluar un terreno antes de concretar la compra?',
                'answer' => 'Sí. La primera etapa del método consiste justamente en relevar la locación, su potencial máximo vendible y las restricciones técnicas y normativas antes de comprometer capital.',
            ],
        ],
    ],
    '/construccion' => [
        'title' => 'Obras y Construcción bajo Modelo EPC en Argentina | AG+',
        'description' => 'Ejecución integral de obras civiles e industriales bajo modelo EPC: ingeniería, logística y administración con control de plazos y presupuesto.',
        'h1' => 'Obras y construcción bajo estándares EPC',
        'image' => AG_DEFAULT_OG,
        'noindex' => false,
        'service' => 'Obras y Construcción bajo Modelo EPC en Argentina',
        'faqs' => [
            [
                'question' => '¿Qué incluye la ejecución de obra bajo modelo EPC?',
                'answer' => 'Abarca ingeniería ejecutiva, gestión de compras y suministros, logística de obrador y ejecución integral en campo con un único interlocutor técnico-económico responsable del plazo, la calidad y el presupuesto acordado.',
            ],
            [
                'question' => '¿Qué tipologías de obras construyen y administran?',
                'answer' => 'Obras civiles, arquitectura corporativa, complejos hoteleros y comerciales, naves y plantas industriales, infraestructura educativa, hospitalaria y desarrollos residenciales de mediana y gran escala.',
            ],
            [
                'question' => '¿Cómo controlan el avance físico y financiero durante la obra?',
                'answer' => 'Aplicamos seguimiento por hitos operativos, certificaciones auditadas, control de compras críticas y lectura semanal de desvíos para anticipar interferencias de cronograma antes de que impacten en el costo final.',
            ],
            [
                'question' => '¿Pueden cotizar y ejecutar sobre un proyecto ejecutivo ya desarrollado?',
                'answer' => 'Sí. Revisamos la documentación ejecutiva existente, verificamos interferencias constructivas y cómputos, y presentamos una propuesta técnica de ejecución con cronograma e hitos verificables.',
            ],
        ],
    ],
    '/proyectos' => [
        'title' => 'Portfolio de Obras e Infraestructura en Argentina | AG+',
        'description' => 'Palacio Libertad (ex CCK), Teatro Colón, City Center Rosario, Hospital Pasteur, Acería SIDERSA y obras de gran escala dirigidas por AG+.',
        'h1' => 'Portfolio de obras y trayectoria',
        'image' => AG_DEFAULT_OG,
        'noindex' => false,
    ],
    '/projects-list' => [
        'title' => 'Portfolio de Obras e Infraestructura en Argentina | AG+',
        'description' => 'Palacio Libertad (ex CCK), Teatro Colón, City Center Rosario, Hospital Pasteur, Acería SIDERSA y obras de gran escala dirigidas por AG+.',
        'h1' => 'Portfolio de obras y trayectoria',
        'image' => AG_DEFAULT_OG,
        'canonicalPath' => '/proyectos',
        'noindex' => false,
    ],
    '/capacidades' => [
        'title' => 'Capacidades en Ingeniería, Dirección y Auditoría | AG+',
        'description' => 'Gerenciamiento de obras, consultoría técnica, dirección de obra, auditoría y gestión económica de proyectos de alta complejidad.',
        'h1' => 'Capacidades y servicios de ingeniería',
        'image' => AG_DEFAULT_OG,
        'noindex' => false,
    ],
    '/nosotros' => [
        'title' => 'Quiénes Somos — Estudio de Ingeniería y Gestión | AG+',
        'description' => 'AG+ acompaña obras y proyectos en Argentina con una lógica de gestión orientada al control técnico, la trazabilidad y el resultado económico.',
        'h1' => 'Quiénes somos — AG+ Ingenieros Asociados',
        'image' => AG_DEFAULT_OG,
        'noindex' => false,
    ],
    '/metodo' => [
        'title' => 'Método de Gestión y Trazabilidad de Obras | AG+',
        'description' => 'Evaluación inicial, planificación técnica y económica, seguimiento y control, cierre y evaluación. Procedimientos claros y trazabilidad total.',
        'h1' => 'Método de trabajo y trazabilidad',
        'image' => AG_DEFAULT_OG,
        'noindex' => false,
    ],
    '/socios' => [
        'title' => 'Socios Fundadores — Ing. Bevilacqua y Velásquez | AG+',
        'description' => 'Ariel Bevilacqua y Gabriel Velásquez: más de 30 años de trayectoria en ingeniería civil, infraestructura y desarrollos de alta complejidad.',
        'h1' => 'Socios fundadores de AG+',
        'image' => AG_DEFAULT_OG,
        'noindex' => false,
    ],
    '/contacto' => [
        'title' => 'Contacto — Evaluación Técnica de Obras sin Cargo | AG+',
        'description' => 'Si necesitás evaluar una obra o proyecto en Argentina, AG+ analiza el caso y propone una intervención respaldada. Primera instancia sin cargo.',
        'h1' => 'Contacto técnico — Coordinar una reunión',
        'image' => AG_DEFAULT_OG,
        'noindex' => false,
    ],
    '/brochure' => [
        'title' => 'Brochure Corporativo | AG+',
        'description' => 'Brochure institucional de AG+ Ingenieros Asociados.',
        'h1' => 'Brochure Corporativo AG+',
        'image' => AG_DEFAULT_OG,
        'noindex' => true,
    ],
    '/admin' => [
        'title' => 'Admin | AG+',
        'description' => 'Panel interno de administración.',
        'h1' => 'Panel interno AG+',
        'image' => AG_DEFAULT_OG,
        'noindex' => true,
    ],
    '/cv/ariel' => [
        'title' => 'CV Ariel Bevilacqua | AG+',
        'description' => 'Currículum profesional del Ing. Ariel Bevilacqua.',
        'h1' => 'CV Ing. Ariel Bevilacqua',
        'image' => AG_DEFAULT_OG,
        'noindex' => true,
    ],
    '/cv/gabriel' => [
        'title' => 'CV Gabriel Velásquez | AG+',
        'description' => 'Currículum profesional del Ing. Gabriel Velásquez.',
        'h1' => 'CV Ing. Gabriel Velásquez',
        'image' => AG_DEFAULT_OG,
        'noindex' => true,
    ],
];

$projects = [
    'palacio-libertad-cck' => [
        'title' => 'Palacio Libertad (ex CCK) | AG+ Proyectos',
        'description' => 'La obra de arquitectura más importante de la República Argentina: 116.000 m² de restauración histórica y área industrial de alta tecnología.',
        'h1' => 'Palacio Libertad (ex CCK)',
        'image' => AG_SITE . '/assets/images/palacio-libertad-1200.webp',
    ],
    'teatro-colon-restauracion' => [
        'title' => 'Teatro Colón | AG+ Proyectos',
        'description' => 'Adecuaciones estructurales, puesta en valor e instalaciones de áreas laterales, subsuelos, Foyer Principal y Salón Dorado del Teatro Colón.',
        'h1' => 'Teatro Colón',
        'image' => AG_SITE . '/assets/images/projects/teatro-colon.webp',
    ],
    'city-center-rosario-complejo' => [
        'title' => 'City Center Rosario | AG+ Proyectos',
        'description' => 'Construcción integral de complejo edilicio de 132.000 m² con hotel 5 estrellas, centro de convenciones, casino y 2.000 cocheras.',
        'h1' => 'City Center Rosario',
        'image' => AG_SITE . '/assets/images/projects/city-center.webp',
    ],
    'hospital-pasteur-villa-maria' => [
        'title' => 'Hospital Pasteur | AG+ Proyectos',
        'description' => 'Construcción integral del Hospital de alta complejidad de 25.000 m² de superficie en Villa María, Provincia de Córdoba.',
        'h1' => 'Hospital Pasteur',
        'image' => AG_SITE . '/assets/images/projects/hospital-pasteur.webp',
    ],
    'viviendas-ypf-barrio-31' => [
        'title' => 'Viviendas YPF Barrio 31 | AG+ Proyectos',
        'description' => 'Ejecución de 26 edificios (1.038 unidades funcionales, 92.000 m²) e infraestructura urbana integral en CABA.',
        'h1' => 'Viviendas YPF Barrio 31',
        'image' => AG_SITE . '/assets/images/projects/viviendas-ypf.webp',
    ],
    'aeropuerto-internacional-cordoba' => [
        'title' => 'Aeropuerto Internacional Córdoba | AG+ Proyectos',
        'description' => 'Infraestructura aeroportuaria de 20.000 m² en Córdoba: adecuación operativa, plataforma y terminal de pasajeros.',
        'h1' => 'Aeropuerto Internacional Córdoba',
        'image' => AG_SITE . '/assets/images/projects/aeropuerto-cordoba.webp',
    ],
    'unidad-detencion-11-etapa-1' => [
        'title' => 'Unidad De Detención N° 11 - Etapa 1 | AG+ Proyectos',
        'description' => 'Gerenciamiento de obra para DINALE SA en Centenario, Neuquén: nuevo pabellón de máxima seguridad, garitas y cerco perimetral.',
        'h1' => 'Unidad De Detención N° 11 - Etapa 1',
        'image' => AG_SITE . '/assets/images/projects/obra-infraestructura.webp',
    ],
    'unidad-detencion-11-etapa-2' => [
        'title' => 'Unidad De Detención N° 11 - Etapa 2 | AG+ Proyectos',
        'description' => 'Gerenciamiento de infraestructura y sistemas de seguridad para ampliación de Unidad De Detención N° 11 en Centenario, Neuquén.',
        'h1' => 'Unidad De Detención N° 11 - Etapa 2',
        'image' => AG_SITE . '/assets/images/projects/obra-infraestructura.webp',
    ],
    'aceria-sidersa-sde' => [
        'title' => 'Acería SIDERSA SDE | AG+ Proyectos',
        'description' => 'Consultoría y control de gestión de obra en San Nicolás para la primera acería integral nueva en Argentina en 50 años (360.000 tn).',
        'h1' => 'Acería SIDERSA SDE',
        'image' => AG_SITE . '/assets/images/projects/sidersa.webp',
    ],
    'escuela-epet-23-anelo' => [
        'title' => 'Escuela E.P.E.T N° 23 | AG+ Proyectos',
        'description' => 'Gerenciamiento integral de obra para el nuevo edificio escolar de 4.000 m² con aulas, talleres y laboratorios en Añelo, Neuquén.',
        'h1' => 'Escuela E.P.E.T N° 23',
        'image' => AG_SITE . '/assets/images/projects/epet-23.webp',
    ],
];

$statusCode = 200;
$meta = null;
$isProject = false;

if (isset($routes[$path])) {
    $meta = $routes[$path];
} elseif (preg_match('#^/proyectos/([a-z0-9-]+)$#i', $path, $matches)) {
    $slug = strtolower($matches[1]);
    $isProject = true;
    if (isset($projects[$slug])) {
        $meta = $projects[$slug];
        $meta['noindex'] = false;
    } else {
        $niceTitle = ucwords(str_replace('-', ' ', $slug));
        $meta = [
            'title' => $niceTitle . ' | AG+ Proyectos',
            'description' => 'Ficha técnica y gestión de obra de ' . $niceTitle . ' por AG+ Ingenieros Asociados.',
            'h1' => $niceTitle,
            'image' => AG_DEFAULT_OG,
            'noindex' => false,
        ];
    }
} else {
    $statusCode = 404;
    $meta = [
        'title' => 'Página no encontrada | AG+',
        'description' => 'La página que buscás no existe o cambió de dirección.',
        'h1' => 'Esta página no existe',
        'image' => AG_DEFAULT_OG,
        'canonicalPath' => '/404',
        'noindex' => true,
    ];
}

http_response_code($statusCode);
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');

$canonicalPath = $meta['canonicalPath'] ?? $path;
$canonical = AG_SITE . ($canonicalPath === '/' ? '/' : $canonicalPath);
$robots = !empty($meta['noindex']) ? 'noindex, follow' : 'index, follow';
$ogImage = $meta['image'] ?? AG_DEFAULT_OG;

$headTags = "\n    <title data-rh=\"true\">" . ag_esc($meta['title']) . "</title>"
    . "\n    <meta data-rh=\"true\" name=\"description\" content=\"" . ag_esc($meta['description']) . "\" />"
    . "\n    <link data-rh=\"true\" rel=\"canonical\" href=\"" . ag_esc($canonical) . "\" />"
    . "\n    <meta data-rh=\"true\" name=\"robots\" content=\"" . ag_esc($robots) . "\" />"
    . "\n    <meta data-rh=\"true\" property=\"og:type\" content=\"website\" />"
    . "\n    <meta data-rh=\"true\" property=\"og:site_name\" content=\"AG+ Ingenieros Asociados\" />"
    . "\n    <meta data-rh=\"true\" property=\"og:locale\" content=\"es_AR\" />"
    . "\n    <meta data-rh=\"true\" property=\"og:title\" content=\"" . ag_esc($meta['title']) . "\" />"
    . "\n    <meta data-rh=\"true\" property=\"og:description\" content=\"" . ag_esc($meta['description']) . "\" />"
    . "\n    <meta data-rh=\"true\" property=\"og:image\" content=\"" . ag_esc($ogImage) . "\" />"
    . "\n    <meta data-rh=\"true\" property=\"og:image:width\" content=\"1200\" />"
    . "\n    <meta data-rh=\"true\" property=\"og:image:height\" content=\"630\" />"
    . "\n    <meta data-rh=\"true\" property=\"og:url\" content=\"" . ag_esc($canonical) . "\" />"
    . "\n    <meta data-rh=\"true\" name=\"twitter:card\" content=\"summary_large_image\" />"
    . "\n    <meta data-rh=\"true\" name=\"twitter:title\" content=\"" . ag_esc($meta['title']) . "\" />"
    . "\n    <meta data-rh=\"true\" name=\"twitter:description\" content=\"" . ag_esc($meta['description']) . "\" />"
    . "\n    <meta data-rh=\"true\" name=\"twitter:image\" content=\"" . ag_esc($ogImage) . "\" />"
    . "\n    <meta data-rh=\"true\" name=\"twitter:url\" content=\"" . ag_esc($canonical) . "\" />";

if (empty($meta['noindex'])) {
    $headTags .= "\n    <script data-rh=\"true\" type=\"application/ld+json\">" . ag_json(ag_organization_schema()) . "</script>";

    if ($path === '/') {
        $headTags .= "\n    <script data-rh=\"true\" type=\"application/ld+json\">" . ag_json([
            '@context' => 'https://schema.org',
            '@type' => 'WebSite',
            '@id' => AG_SITE . '/#website',
            'url' => AG_SITE,
            'name' => 'AG+ Ingenieros Asociados',
            'inLanguage' => 'es-AR',
            'publisher' => ['@id' => AG_SITE . '/#organization'],
        ]) . "</script>";
    } else {
        $breadcrumbs = [
            ['@type' => 'ListItem', 'position' => 1, 'name' => 'Inicio', 'item' => AG_SITE . '/'],
        ];
        if ($isProject) {
            $breadcrumbs[] = ['@type' => 'ListItem', 'position' => 2, 'name' => 'Proyectos', 'item' => AG_SITE . '/proyectos'];
            $breadcrumbs[] = ['@type' => 'ListItem', 'position' => 3, 'name' => $meta['h1'], 'item' => $canonical];
        } else {
            $crumbName = trim((string)preg_replace('/\s*[—|].*$/', '', $meta['title']));
            $breadcrumbs[] = ['@type' => 'ListItem', 'position' => 2, 'name' => $crumbName, 'item' => $canonical];
        }
        $headTags .= "\n    <script data-rh=\"true\" type=\"application/ld+json\">" . ag_json([
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => $breadcrumbs,
        ]) . "</script>";
    }

    if (!empty($meta['service'])) {
        $headTags .= "\n    <script data-rh=\"true\" type=\"application/ld+json\">" . ag_json([
            '@context' => 'https://schema.org',
            '@type' => 'Service',
            'name' => $meta['service'],
            'description' => $meta['description'],
            'url' => $canonical,
            'provider' => ['@id' => AG_SITE . '/#organization'],
            'areaServed' => ['@type' => 'Country', 'name' => 'Argentina'],
        ]) . "</script>";
    }

    if (!empty($meta['faqs'])) {
        $mainEntity = [];
        foreach ($meta['faqs'] as $faq) {
            $mainEntity[] = [
                '@type' => 'Question',
                'name' => $faq['question'],
                'acceptedAnswer' => [
                    '@type' => 'Answer',
                    'text' => $faq['answer'],
                ],
            ];
        }
        $headTags .= "\n    <script data-rh=\"true\" type=\"application/ld+json\">" . ag_json([
            '@context' => 'https://schema.org',
            '@type' => 'FAQPage',
            'mainEntity' => $mainEntity,
        ]) . "</script>";
    }
}

$htmlPath = __DIR__ . '/index.html';
$html = is_file($htmlPath) ? (string)file_get_contents($htmlPath) : '<!DOCTYPE html><html lang="es-AR"><head></head><body><div id="root"></div></body></html>';

$html = (string)preg_replace('/<title>.*?<\/title>/is', trim($headTags), $html, 1);
$fallbackBody = ag_render_semantic_fallback($meta, $path, $meta['faqs'] ?? []);
$html = str_replace('<div id="root"></div>', '<div id="root">' . $fallbackBody . '</div>', $html);

echo $html;
