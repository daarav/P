    const slides = [
        {
            image: "images/project_2025/1.png",
            card: `
                <h3 class="titulo-proyecto">Backend de Gestión Logística</h3>

                <div class="fact tipo-linea">
                    <h3>Tipo:</h3>
                    <p>Prácticas Profesionales (2025)</p>
                </div>

                <div class="fact technologies tecnologias-linea">
                    <h3>Tecnologías:</h3>
                    <div class="tech-icons">
                        <img src="images/java.png" alt="Java">
                        <img src="images/spring-logo.png" alt="Spring Boot">
                        <img src="images/sqlserver.jpg" alt="SQL Server">
                    </div>
                </div>

                <div class="fact">
                    <p>
                        Desarrollo de backend para un sistema integral de gestión logística,
                        enfocado en inventarios, almacenes y operaciones empresariales.
                    </p>
                </div>

                <div class="fact codigo-linea">
                    <h3>Código</h3>
                    <div class="tech-icons">
                        <a href="https://github.com/daarav/practicas_2025" target="_blank" rel="noopener noreferrer">
                            <img src="images/tecnologia.png" alt="GitHub">
                        </a>
                    </div>
                </div>
            `
        },
        {
            image: "images/project_2025/2.png",
            card: `
                <h3 class="titulo-proyecto">Proyecto</h3>

                    <p>
                        Proyecto backend enfocado en la creación de APIs REST para un sistema integral de gestión de logística, inventarios, almacenes, transporte, usuarios y procesos operativos de una empresa.
                        <br>
                        <br>
                        El desarrollo se centró exclusivamente en la construcción de endpoints, lógica de negocio y procedimientos almacenados en SQLServer utilizando Spring Boot 3.
                    </p>
                    <p>
                        Debido a requerimeintos de la empresa se tuvieron que consumir stores utilizando
                        JDBCTemplate
                    </p>

            `
        },
        {
            image: "images/project_2025/3.png",
            card: `
                <h3 class="titulo-proyecto">Arquitectura Backend</h3>

                    <p>
                        Utilize una arquitectura backend modular basada en capas 
                        <br>
                        <h4 class="titulo-proyecto">Application <-> Domain <-> Infrastructure <-> Presentation</h4>
                        Implemente DTOs de entrada y de salida para protejer la entidad con sus respectivas validaciones
                        con jakarta validation constraints y utilizando JsonPropertyOrder para formatear la salida con sus respectivos mappers manuales
                    </p>
                    <p>
                        En el repositorio consumi los stores utilizando JdbcTemplate
                    </p>
                    <p>
                        Como estaba utilizando stores en el service le puse la anotacion @Transactional
                    </p>
            `
        },
        {
            image: "images/project_2025/8.png",
            card: `
                <h3 class="titulo-proyecto">Configuracion</h3>

                <p>
                    Aqui implemente configuraciones como Swagger para documentar y probar los
                    endpoints, Jackson para eliminar los espacios al inicio o al final de
                    los datos.
                </p>
                <p>
                    Algunos filtros para controlarlas peticiones HTTP y una configuración de seguridad para el cifrado de contraseñas 
                     con BCryptPasswordEncoder asi como tambien los respectivos handlers para cachear cualquier error.
                </p>
                <p>
                    El objetivo principal fue evitar que la API se rompiera ante errores inesperados.
                </p>

            `
        },
        {
            image: "images/project_2025/4.png",
            card: `
                <h3 class="titulo-proyecto">Base de datos</h3>

                <p>
                    Mi objetivo fue construir un modelo de datos completo que permita registrar, organizar y controlar
                    las principales operaciones logísticas de la empresa, asegurando una mejor trazabilidad de la
                    información y facilitando el mantenimiento del sistema evitando caer en la sobre-ingenieria.
                </p>

            `
        },
        {
            image: "images/project_2025/5.png",
            card: `
                <h3 class="titulo-proyecto">Tablas</h3>

                <p>
                    Al crear las tablas agregué campos de fecha de creación 
                    para llevar un tracking del registro de datos yla trazabilidad sobre los datos
                </p>

                <p>
                    Sobre la trazabilidad genere una tabla de reportes de cambios de creacion,modificacion
                    y activacion y desactivacion asi como tambien logs de login y de erroes.
                </p>

                <p>
                    Dejé bien indentado el codigo con comentarios dentro de la estructura para que cualquiera con los conociminetos basicos
                    pueda entender la función de cada tabla en caso necesite dar soporte
                    en el futuro.
                </p>
            `
        },
                
        {
            image: "images/project_2025/6.png",
            card: `
                <h3 class="titulo-proyecto">Stores Procedures</h3>

                    <p>Debito a los requerimientos tuve que utilizar stores para algunos insert</p>

                    <p>Lo que mas recuerdo son estos inserts de las tablas con detalles 
                    como el registro de guia de entrada de inventario
                    ya que si no estaba algun producto no existia se tenia que
                    crear desde el store.
                    </p>
                    
                    <p>Tambien hize stores para la presentacion de vistas 
                    con inner joins y filtrado de datos para la comprovacion
                    de inventarios dependiendo de los locales de la empresa.
                    </p>
            `
        },        
        {
            image: "images/project_2025/7.png",
            card: `
                <h3 class="titulo-proyecto">Documentacion</h3>

                    <p>Para esto utilize el poderoso Swagger para poder documentar todo.</p>

                    <p>Intente implmentar Doxygen para complementar la documentacion mas completa
                        y visual pero 
                        ensusiaba mucho el codigo por eso opte por no seguir utilizandolo.
                    </p>
            `
        }
        
    ];

// ================= ABOUT ME SLIDER =================
const aboutSlides = [

    {
        image: "images/about_me/13.png",
        card: `
            <h3 class="titulo-proyecto">Sobre mi</h3>

                <p class="texto"> 
                    Desde pequeño siempre tuve curiosidad por entender cómo funcionaban
                    las cosas detrás de una computadora. Esa curiosidad comenzó con los
                    videojuegos, creando mapas y explorando cómo estaban construidos, 
                    y con el tiempo me llevó al mundo de la programación.
                    <br>
                    <br>
                    Comencé a programar con HTML y posteriormente descubrí Java, lenguaje
                    con el que desarrollé gran parte de mi camino como programador. Con 
                    el tiempo fui incorporando nuevas herramientas y tecnologías, pero 
                    Java continúa siendo el lenguaje con el que más disfruto construir soluciones.
                    <br>
                    <br>
                    Actualmente soy Ingeniero de Sistemas orientado al desarrollo backend, con 
                    experiencia práctica en sistemas empresariales de ventas, logística e 
                    inventarios. Me interesa crear herramientas que automaticen procesos, 
                    organicen información y ayuden a las personas a trabajar de forma más eficiente.
                </p>
                <p class="texto"> 
                    Porque si ya recorriste el camino, ¿por qué deberías volver a recorrerlo?
                </p>
            <div class="fact technologies tecnologias-linea">
                    <h3>Nacionalidad:</h3>
                    <div class="tech-icons">
                        <img src="images/PE.png" alt="Peru">
                    </div>
            </div>
        `
    },
    {
        image: "images/about_me/8.png",
        card: `
            <h3 class="titulo-proyecto">JAVA FX ?</h3>

            <div class="fact">
                <p>
                He utilizado el framework Java FX para desarrollar algunas aplicaciones de escritorio. 
                Me gusta programar en entornos con hardware limitado o tecnologias mas antiguas 
                lo cual me obliga a optimizar recursos.
                </p>
            </div>
        `
    },
    {
        image: "images/about_me/5.png",
        card: `
            <h3 class="titulo-proyecto">PHP ?</h3>

            <div class="fact">
                <p>
                    He llegado a programar en PHP desarrollando una pagina web con un dashboard, 
                    utilizando la plantilla ETLAdmin. 
                    Aunque no es mi lenguaje preferido,podria programarlo si es necesario.
                </p>
            </div>
        `
    },
    {
        image: "images/about_me/9.jpg",
        card: `
            <h3 class="titulo-proyecto">Androit?</h3>

                <p>
                    He programado algunos proyectos con androit siempre de base 
                    utilizando java pero algunos dicen que ya esta obsoleto java
                    para androit, en algun futuro aprendere kotlin junto con
                    Jeckpack Compose.
                </p>
                <p>
                    Tengo que aprendeder ese stack, ya que tengo algunas 
                    ideas en mente.
                </p>
        `
    },
    {
        image: "images/about_me/11.jpg",
        card: `
            <h3 class="titulo-proyecto">Redes ?</h3>

                <p>
                    No lo se me gusta mas programar y crear pero
                    si se diera la oportunidad yo si trabajaria en campo
                    aunque no se mucho de linux a lo mucho ise algunas 
                    cosas con Active Directory para la gestion de usuarios
                    y permisos.
                </p>
        `
    },

        {
        image: "images/about_me/4.png",
        card: `
            <h3 class="titulo-proyecto">y si no funciona ?</h3>

            <div class="fact">
                <p>
                    Si no se da lo de ser backend en Java me gustaria 
                    enfocarme en crear juegos me siento feliz pensando en las
                    mecanicas y contruir los esceenarios desde cero
                    disfruto pensar en la jugabilidad y la experiencia del usuario.
                </p>
            </div>
        `
    }
];

// ================= PROJECT UNITY SLIDER =================

const salesSlides = [
    {
        image: "images/project_2026_II/1.jpg",
        card: `
            <h3 class="titulo-proyecto">Sistema de Ventas </h3>

            <div class="fact tipo-linea">
                <h3>Tipo:</h3>
                <p>Practicas Profesionales (2026)</p>
            </div>

            <div class="fact technologies tecnologias-linea">
                <h3>Tecnologías:</h3>
                <div class="tech-icons">
                    <img src="images/java.png" alt="Java">
                    <img src="images/spring-logo.png" alt="Spring Boot">
                    <img src="images/sqlserver.jpg" alt="sqlserver">
                </div>
            </div>

            <div class="fact">
                <p>
                Desarrollé funcionalidades backend y APIs REST para la gestión 
                de clientes, ventas y operaciones comerciales. Implementé reglas 
                de negocio, validaciones y procesos de gestión de información, 
                contribuyendo a centralizar y organizar las operaciones de venta del sistema.
                </p>
            </div>
                        <div class="fact codigo-linea">
                <h3>Código</h3>
                <div class="tech-icons">
                    <a href="https://github.com/seyalexander/EASYCLOUD_GESTOR" target="_blank" rel="noopener noreferrer">
                        <img src="images/tecnologia.png" alt="GitHub">
                    </a>
                </div>
            </div>
        `
    }    /*
    {
        image: "images/project_2024/2.png",
        card: `
            <h3 class="titulo-proyecto">Por que</h3>

            <p>
                En un curso de la carrera nos pidieron crear un juego educativo
                se me vino ala mente crear un juego que ayude a reforzar los
                conocimientos admiquiridos sobre programacion
            </p>
            <p>
                Devo admitir que pasar de Java a C# fue un reto ya que pasas de 
                controlar clases a controlar eventos que suceden en el entorno 
                ,colisiones y comportamiento dinamico.
                Fue un poco dificil pero me gusto el cambio ya que fue un cambio de paradigma
                me ayudo a entender como el codigo iteractura ya con un entorno 
                virtual.
            </p>
        `
    }
,
    {
        image: "images/project_2024/4.png",
        card: `
            <h3 class="titulo-proyecto">Sistema de preguntas</h3>

            <p>
                Parti con la base que la mecanica principal son las preguntas
                o cualquier mecanica que la contuviera me enfoque en 
                darle un toque mas artistico y menos repetitivo para que
                no se sienta tanto como un examen si no una experiencia diferente
                e interactiva.
            </p>

            <p>
                Por ejemplo, preguntas sobre librerias, fechas, tipos de datos
                y conceptos basicos de programacion.
            </p>
        `
    },
    {
        image: "images/project_2024/5.png",
        card: `
            <h3 class="titulo-proyecto">Tiempo</h3>

            <p>
                Devido ala duracion del semestre no pude implementar muchas
                ideas que se ocurrieron ya sea por falta de conocimiento en el lenguaje
                asi como tambien poca experiencia con el motor
                o por que deplano no sabia como implementar algunas mecanicas en 
                mete.
            </p>

            <p>
                Trate de darle por lo mas que pude mecanicas diferentes entre si que 
                se sienta la variedad buscando mantener el interes del usuario.
            </p>
        `
    },
    {
        image: "images/project_2024/6.png",
        card: `
            <h3 class="titulo-proyecto">Lo que aprendi</h3>

            <p>
                Fue hermoso crear un juego aunque no fuera del genero
                que me ubiese gustado aprendi mucho ya que 
                trabaje con escenas, camaras, canvas y objetos 3D, 
                y scripts para controlar la logica del juego.
            </p>

            <p>
                Intente darle la mejor oporganizaicon que pude al proyecto con
                el conocimiento que tenia en ese momento.
                <br>
                A futuro me gustaria seguir 
                desarrollando videojuegos y mejorar cada vez mas mis habilidades en esta area.
            </p>
        `
    }
        */
];

// ================= PROJECT RUTAS SLIDER =================

const rutasSlides = [
    {
        image: "images/project_2026/1.png",
        card: `
            <h3 class="titulo-proyecto">Sistema de Rutas</h3>

            <div class="fact tipo-linea">
                <h3>Tipo:</h3>
                <p>Prácticas Profesionales (2026)</p>
            </div>

            <div class="fact technologies tecnologias-linea">
                <h3>Tecnologías:</h3>
                <div class="tech-icons">
                    <img src="images/java.png" alt="Java">
                    <img src="images/spring-logo.png" alt="Spring Boot">
                    <img src="images/mysql.png" alt="Mysql">
                </div>
            </div>

            <div class="fact">
                <p>
                    Desarrollo de un sistema enfocado en la planifiacion y 
                    gestión de rutas,
                    permitiendo visualizar información relacionada con recorridos.
                </p>
            </div>
            <div class="fact codigo-linea">
                <h3>Código</h3>
                <div class="tech-icons">
                    <a href="https://github.com/daarav/practicas_2026" target="_blank" rel="noopener noreferrer">
                        <img src="images/tecnologia.png" alt="GitHub">
                    </a>
                </div>
            </div>
        `
    },
    {
        image: "images/project_2026/11.png",
        card: `
            <h3 class="titulo-proyecto">Proyecto</h3>

        <p class="texto">
            La información de las rutas de mantenimiento se generaba mediante archivos
            Excel que eran entregados a los empleados para su consulta, lo que hacía 
            que el proceso fuera poco práctico y tedioso.
            <br><br>
            Desarrollé una aplicación capaz de procesar estos archivos Excel, extraer 
            la información relevante y transformarla en una estructura organizada y 
            fácil de visualizar, facilitando la consulta y gestión de las rutas de mantenimiento.
        </p>

        `
    },
    {
        image: "images/project_2026/2.png",
        card: `
            <h3 class="titulo-proyecto">Arquitectura</h3>

            <p>
            Durante el desarrollo también implementé una arquitectura hexagonal, 
            utilizando puertos y adaptadores para desacoplar la lógica de negocio 
            de la infraestructura y la base de datos, logrando una estructura más 
            organizada, mantenible y preparada para futuras mejoras.
            </p>

        `
    }
];
    /*
                ███████╗███████╗███████╗    ██╗   ██╗ ██████╗ ██╗   ██╗
                ██╔════╝██╔════╝██╔════╝    ╚██╗ ██╔╝██╔═══██╗██║   ██║
                ███████╗█████╗  █████╗       ╚████╔╝ ██║   ██║██║   ██║
                ╚════██║██╔══╝  ██╔══╝        ╚██╔╝  ██║   ██║██║   ██║
                ███████║███████╗███████╗       ██║   ╚██████╔╝╚██████╔╝
                ╚══════╝╚══════╝╚══════╝       ╚═╝    ╚═════╝  ╚═════╝

                     .      +###%%%%%%%%%#+-.  .   :=*+   .                        
                        . .#%###%%%%%%%%%%%%%%%%%%%%%%#%*+-                        
    .             .      +=%%%%%%%%%%%%%%%%%%%%%%%%%%%%%*:                         
              .          :#%%%%%%%%%%%%%%%%%%%%%%%%%%%%#*.             ..          
     .                    *%%%%##%%%%%%%%%%%%%%%%%%%%%%%=       .    .             
 .                       *%%%%%%%---:--+#%%%%%%%%%%%#%%%%*+-   ..    .             
                  .    :+##**#%%+--::::::::::::::--+=-====--=++:      .            
    .             :+*+=--==-===+=-=---::::::::::===+-:-:-:::-=::*-     .           
      .   .  .   **-:::====+++--:+===::+####*::-+#===####*+==--::#.    .           
                :*::-=+**+###*+#*--######%%%########+*#%#*++#+=::=-                
        .       *---=#*#*=*#%%%#+##%%%###%#%##%%%%*##==#%%%#+*+--:*.               
               ++::==**+=#%%%%%%#*%%%%%####%#%%%%#*%=+%%%%%%#++=-:=#.              
              :#::--=*#%#%%%%%%%#*#####==--==%###**%#%%%%%%%#*+--:-+=      .       
              *-::-==*+#%%%%%##%**%%%%*+==-=-+###%+#%%%%%%#***+-::--*:             
.         .  *+--:-==-++*#%%%##*####=--*:-:++==*###++#%%%%#+*==-::--=#:            
            *=--::::-:-*+#****#+=+=-=*=:::::+==-=+==+*****#++-::::--==#   .        
           ++=--:::::-=+=+===----=+*=-=:=::::*--==-----==-===-:::::-=-*=           
          .#+=--:::::=-=----=+++=-:::-=+*##*+:-:-::--=+*=------::::---+#.          
          -*:=----:--=====+**==:-==-+%%%%%%%%%%#++*::-=* :-+**=--:::-=-=+      .  .
      .   #-=--::---*.      *==-:-*%#%%%#%###%#%##-::-+-     +=-::::--=-*:      .  
  .      *+---::::--* .     ====:::::::+----+::::::::-*       *-:::::+--=#         
.       :*-=::::::-+-        *+---:::::-=--:::::::::=#.       *-::::::---*:        
       .#==--:::::-#.         **=-:::::::++=::::::-*++     .  +=::::::--=-*     .  
    .  *+----:::::=*     .    +--+=-::--:::::::-=*=-+-     .  =+-:::::----*.       
      -*-=:::::::-==        -##--+=*==--:::::-=++=--*+:  .    =+-::::::-=-=+       
      #-=-:-:::::-=- .    .#=+#-----==+#####*+==----*+=#:     =+-::::::-:=:#.      
     ++:-:-::::::-+:     .*==+++-----+--------=-----*#+++#:   -*-::::::----==      
    .#:=-::::::::-+.   .*++====++-----=+-----------++=====*.  -*--::::::--=:*..    
    =+--=-:::::::-*..-+%%*=+======+=---===-------++--====##%#*=#--:::::--====*     
    #==--::::::::-*%###%%%%*=========*+=======+*+--=+==+%#####%#--:::::::----*:    
   -*-=--::::::::-*%##%%%%%%%%*======+%%%#+%%%#*+====+#%%%##%%%#=-:::::::--+--*    
  .+++---::::::::-+%%%%%%%%%%%%%%%%**%%%%%##%%%%++==#%%%%%%%%%%%=-:::::::::===++   
  .*+====+======++*%%%%%%%%%%%%%%%%%%%%%%#%*%%%%%%#%%%%%%%%%%%%%*++=====+=====+#.  
  
██╗  ██╗███████╗███████╗██████╗     ██╗    ██╗ █████╗ ████████╗ ██████╗██╗  ██╗██╗███╗   ██╗ ██████╗
██║ ██╔╝██╔════╝██╔════╝██╔══██╗    ██║    ██║██╔══██╗╚══██╔══╝██╔════╝██║  ██║██║████╗  ██║██╔════╝
█████╔╝ █████╗  █████╗  ██████╔╝    ██║ █╗ ██║███████║   ██║   ██║     ███████║██║██╔██╗ ██║██║  ███╗
██╔═██╗ ██╔══╝  ██╔══╝  ██╔═══╝     ██║███╗██║██╔══██║   ██║   ██║     ██╔══██║██║██║╚██╗██║██║   ██║
██║  ██╗███████╗███████╗██║         ╚███╔███╔╝██║  ██║   ██║   ╚██████╗██║  ██║██║██║ ╚████║╚██████╔╝
╚═╝  ╚═╝╚══════╝╚══════╝╚═╝          ╚══╝╚══╝ ╚═╝  ╚═╝   ╚═╝    ╚═════╝╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝ ╚═════╝
    */
// ================= FEEDBACK FORM =================

const feedbackForm = document.getElementById("feedback-form");

if (feedbackForm) {
    const feedbackCard = document.querySelector(".hover-feedback");
    const feedbackBtn = document.getElementById("btn-feedback");
    const feedbackTextarea = feedbackForm.querySelector("textarea");
    const feedbackInputs = feedbackForm.querySelectorAll("input");

    // Si ya envió antes desde este navegador
    if (localStorage.getItem("feedbackEnviado") === "true") {
        feedbackCard.classList.add("activo");
        feedbackBtn.disabled = true;
        feedbackBtn.textContent = "Feedback ya enviado";
        feedbackTextarea.disabled = true;

        feedbackInputs.forEach(input => {
            input.disabled = true;
        });
    }

    feedbackForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Doble seguridad por si intenta enviar otra vez
        if (localStorage.getItem("feedbackEnviado") === "true") {
            alert("Ya enviaste tu feedback. Gracias.");
            return;
        }

        feedbackBtn.disabled = true;
        feedbackBtn.textContent = "Enviando...";

        const formData = new FormData(feedbackForm);

        try {
            const response = await fetch(feedbackForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                localStorage.setItem("feedbackEnviado", "true");

                feedbackCard.classList.add("activo");
                feedbackBtn.textContent = "Feedback enviado";
                feedbackTextarea.disabled = true;

                feedbackInputs.forEach(input => {
                    input.disabled = true;
                });

            } else {
                feedbackBtn.disabled = false;
                feedbackBtn.textContent = "Enviar feedback";
                alert("No se pudo enviar el feedback.");
            }

        } catch (error) {
            feedbackBtn.disabled = false;
            feedbackBtn.textContent = "Enviar feedback";
            alert("Error de conexión.");
        }
    });
}

function crearSlider(slides, imageId, contentId, nextClass, prevClass) {
    let current = 0;

    const image = document.getElementById(imageId);
    const content = document.getElementById(contentId);
    const nextBtn = document.querySelector(nextClass);
    const prevBtn = document.querySelector(prevClass);

    if (!image || !content || !nextBtn || !prevBtn) return;

    function updateButtons() {
        prevBtn.disabled = current === 0;
        nextBtn.disabled = current === slides.length - 1;
    }

    function showSlide() {
        image.src = slides[current].image;
        content.innerHTML = slides[current].card;
        updateButtons();
    }

    nextBtn.addEventListener("click", () => {
        if (current < slides.length - 1) {
            current++;
            showSlide();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (current > 0) {
            current--;
            showSlide();
        }
    });

    showSlide();
}

crearSlider(slides, "slider-image", "card-content", ".next", ".prev");
crearSlider(aboutSlides, "about-image", "about-content", ".about-next", ".about-prev");
crearSlider(salesSlides, "unity-slider-image", "unity-card-content", ".unity-next", ".unity-prev");
crearSlider(rutasSlides, "rutas-slider-image", "rutas-card-content", ".rutas-next", ".rutas-prev");

// ================= PROTECCIÓN BÁSICA =================

// Bloquear click derecho
document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
});

// Bloquear arrastrar imágenes
document.addEventListener("dragstart", (e) => {
    e.preventDefault();
});

// Bloquear selección con mouse
document.addEventListener("selectstart", (e) => {
    e.preventDefault();
});

// Bloquear algunos atajos comunes
document.addEventListener("keydown", (e) => {

    // F12
    if (e.key === "F12") {
        e.preventDefault();
        return false;
    }

    // Ctrl + Shift + I
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "i") {
        e.preventDefault();
        return false;
    }

    // Ctrl + Shift + J
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "j") {
        e.preventDefault();
        return false;
    }

    // Ctrl + Shift + C
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        return false;
    }

    // Ctrl + U
    if (e.ctrlKey && e.key.toLowerCase() === "u") {
        e.preventDefault();
        return false;
    }

    // Ctrl + S
    if (e.ctrlKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        return false;
    }

    // Ctrl + P
    if (e.ctrlKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        return false;
    }
});