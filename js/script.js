$(document).ready(function() {

    // ===================================================
    // 1. INYECTAR LA BARRA DE MENÚ (PASTILLA DE CRISTAL)
    // ===================================================
    $("#fer-nav").html(`
        <nav class="navbar navbar-expand-lg navbar-fer-pill fixed-top">
            <div class="container-fluid px-3">
                <a class="navbar-brand-fer" href="index.html">💜 Fer 2026</a>
                <button class="navbar-toggler custom-fer-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavFer">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse justify-content-end" id="navbarNavFer">
                    <ul class="navbar-nav gap-1">
                        <li class="nav-item"><a class="nav-link-fer" href="index.html">Inicio</a></li>
                        <li class="nav-item"><a class="nav-link-fer" href="noticias.html">Noticias</a></li>
                        <li class="nav-item"><a class="nav-link-fer" href="grupos.html">Grupos</a></li>
                        <li class="nav-item"><a class="nav-link-fer" href="estdios.html">Estadios</a></li>
                        <li class="nav-item"><a class="nav-link-fer" href="top.html">Top</a></li>
                        <li class="nav-item"><a class="nav-link-fer" href="apuestas.html">Apuestas</a></li>
                    </ul>
                </div>
            </div>
        </nav>
    `);

    // ===================================================
    // 2. DETECTOR AUTOMÁTICO DE PÁGINA ACTIVA (.ACTIVE)
    // ===================================================
    const locationPath = window.location.pathname.split("/").pop();
    
    $(".nav-link-fer").each(function() {
        const linkHref = $(this).attr("href");
        if (locationPath === linkHref || (locationPath === "" && linkHref === "index.html")) {
            $(this).addClass("active");
        } else {
            $(this).removeClass("active");
        }
    });

    // ===================================================
    // 3. EVENTO DE CAJA INTERACTIVA SORPRESA (INDEX)
    // ===================================================
    $("#btn-fer-magic").click(function() {
        $("#fer-magic-box").slideToggle(400);
    });

    // ===================================================
    // 4. ANIMACIÓN DESPLEGABLE PARA NOTICIAS (NOTICIAS)
    // ===================================================
    $(".btn-fer-news-toggle").click(function() {
        const fullContent = $(this).prev(".news-full-content");
        fullContent.slideToggle(300);
        
        if ($(this).text().includes("más")) {
            $(this).text("Leer menos ✨");
            $(this).css({"background-color": "#9333ea", "color": "#ffffff", "border-color": "#9333ea"});
        } else {
            $(this).text("Leer más ✨");
            $(this).css({"background-color": "transparent", "color": "#9333ea", "border-color": "#d8b4fe"});
        }
    });

    // ===================================================
    // 5. FILTRADO DINÁMICO DE FASE DE GRUPOS (GRUPOS)
    // ===================================================
    $("#group-search").on("keyup", function() {
        const value = $(this).val().toLowerCase();
        $("#groups-grid .group-card-box").filter(function() {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
        });
    });

    // ===================================================
    // 6. FILTRO DE SEDES POR PAÍSES (ESTADIOS)
    // ===================================================
    $(".btn-fer-filter").click(function() {
        const filterValue = $(this).attr("data-filter");
        $(".btn-fer-filter").removeClass("active");
        $(this).addClass("active");

        if (filterValue === "all") {
            $(".stadium-card-box").hide().fadeIn(400);
        } else {
            $(".stadium-card-box").hide();
            $(".stadium-card-box." + filterValue).fadeIn(400);
        }
    });

    // ===================================================
    // 7. DESPLIEGUE DE ESTADÍSTICAS DE JUGADORES (TOP)
    // ===================================================
    $(".btn-fer-stats").click(function() {
        const statsBox = $(this).prev(".player-stats-box");
        statsBox.slideToggle(300);
        
        if ($(this).text().includes("Ver")) {
            $(this).text("Ocultar Detalles 💜");
            $(this).css({"background-color": "#9333ea", "color": "#ffffff", "border-color": "#9333ea"});
        } else {
            $(this).text("Ver Estadísticas ✨");
            $(this).css({"background-color": "transparent", "color": "#9333ea", "border-color": "#d8b4fe"});
        }
    });

});

// ===================================================
    // 8. SIMULADOR DE QUINIELA INTERACTIVA (APUESTAS)
    // ===================================================
    let picks = {};

    $(".btn-fer-pick").click(function() {
        const matchCard = $(this).closest(".card-match-fer");
        const matchId = matchCard.attr("data-match");
        const teamSelected = $(this).attr("data-pick");

        // Quitar selección previa en este partido específico
        matchCard.find(".btn-fer-pick").removeClass("selected");
        
        // Marcar el botón clickeado
        $(this).addClass("selected");

        // Guardar la selección en nuestro registro
        picks[matchId] = teamSelected;

        // Actualizar la interfaz del boleto lateral
        updateTicketUI();
    });

    // Escuchar cambios en la caja de puntos ingresados
    $("#faith-points").on("input", function() {
        calculateTotalRewards();
    });

    function updateTicketUI() {
        const container = $("#ticket-choices");
        container.empty(); // Limpiar el contenedor del ticket

        const totalPicks = Object.keys(picks).length;

        if (totalPicks === 0) {
            $("#empty-ticket-msg").show();
        } else {
            $("#empty-ticket-msg").hide();
            
            // Recorrer las elecciones hechas e inyectarlas visualmente
            for (let id in picks) {
                container.append(`
                    <div class="ticket-item-row d-flex justify-content-between align-items-center mb-2">
                        <span class="text-muted">Partido ${id}:</span>
                        <strong class="text-purple-dark">✨ ${picks[id]}</strong>
                    </div>
                `);
            }
        }

        // Cada elección simula subir el multiplicador x1.5 puntos
        const multiplier = (totalPicks * 1.5).toFixed(1);
        $("#ticket-multiplier").text("x" + multiplier);

        calculateTotalRewards();
    }

    function calculateTotalRewards() {
        const points = parseInt($("#faith-points").val()) || 0;
        const totalPicks = Object.keys(picks).length;
        const multiplier = totalPicks * 1.5;
        
        // Calcular resultado final
        const reward = Math.round(points * multiplier);
        $("#ticket-reward").text(reward + " Pts");
    }

    // Botón de enviar predicción con alerta animada
    $("#btn-submit-ticket").click(function() {
        const totalPicks = Object.keys(picks).length;
        if (totalPicks === 0) {
            alert("¡Hey Fer! Elige al menos una predicción antes de enviar tu boleto. 🔮");
        } else {
            alert("🔮 ¡Predicciones registradas con éxito! Tu boleto ha sido guardado de forma segura en la simulación.");
        }
    });