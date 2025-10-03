<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sobre Mí - Antonia Garcés Solar</title>
<link href="style.css" rel="stylesheet"/>
</head>
<body>
<div class="container">
    <header class="header">
        <h1>Antonia Garcés Solar</h1>
        <p>Estudiante de Diseño Industrial</p>
    </header>

    <nav class="nav">
        <a href="index.html">Portafolio</a>
        <a href="about.html" class="active">Sobre de Mí</a>
        <a href="#contact">Contacto</a>
    </nav>

    <main class="content-section">
        <h2>Sobre Mí</h2>
        <p>Soy estudiante de Diseño Industrial en sexto semestre, con experiencia en el desarrollo de proyectos académicos y conceptuales orientados a la innovación sostenible, el diseño de productos y la creación de experiencias de usuario.</p>

        <h3>Experiencia y Proyectos</h3>
        <p>He participado en proyectos que abarcan desde luminarias inspiradas en la naturaleza hasta mobiliario, diseño de servicios, juguetes educativos y empaques sustentables, aplicando metodologías centradas en el usuario y el entorno.</p>
        <p>Durante tercero y cuarto medio, participé en el programa IB (Bachillerato Internacional), donde logré desarrollar una mirada más crítica y analítica, fortaleciendo mi capacidad de observación, pensamiento reflexivo y enfoque en soluciones integrales.</p>
        
        <h3>Fortalezas</h3>
        <ul>
            <li>Creatividad y Pensamiento Crítico: Capacidad para generar soluciones innovadoras y funcionales.</li>
            <li>Diseño Sustentable: Enfoque profesional basado en la combinación de funcionalidad, estética y sostenibilidad.</li>
            <li>Competencias Técnicas: Conocimientos en procesos de prototipado, materiales, manejo de máquinas y representación visual.</li>
            <li>Trabajo en Equipo: Habilidad para colaborar eficazmente y potenciar el rendimiento colectivo.</li>
            <li>Atención al Detalle: Rigurosidad para asegurar la calidad en la ejecución de los proyectos.</li>
        </ul>

        <h3>Filosofía Personal</h3>
        <p>Mi filosofía profesional se basa en un diseño responsable que combina funcionalidad, estética y sostenibilidad. Creo que cada proyecto debe mejorar la vida de las personas, generar experiencias significativas y ser respetuoso con el medio ambiente.</p>
        <p>A nivel personal, me apasiona viajar y conocer distintas culturas. A lo largo de mi vida he tenido la suerte de hacerlo, lo que ha afinado mi mirada y me ha enseñado a observar los detalles de lo cotidiano, transformándolos en ideas y soluciones interesantes para mis proyectos.</p>
    </main>
<<section id="grafico">
    <div style="max-width: 800px; margin: 50px auto; text-align: center; padding: 20px; background: white; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        <h2 style="margin-bottom: 30px; color: #333;">Mis promedios de Taller de Diseño</h2>
        <div style="width: 100%; height: 400px;">
            <canvas id="myLineChart"></canvas>
        </div>
    </div>
</section>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
    const ctx = document.getElementById('myLineChart').getContext('2d');
    const myLineChart = new Chart(ctx, {
        type: 'line', 
        data: {
            labels: ['Taller 1', 'Taller 2', 'Taller 3', 'Taller 4', 'Taller 5', 'Taller 6']
            datasets: [{
                label: 'Desempeño',
                data:   data: [50, 75, 95, 100, 99,100],
                borderColor: 'rgba(255,203,217, 1)',
                backgroundColor: 'rgba(242,206,218, 0.2)',
                fill: true,
                tension: 0.3, 
                pointBackgroundColor: 'rgba(225,0,128, 1)',
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    enabled: true
                }
            }
        }
    });
</script>
    </section>
    <footer class="footer" id="contact">
        <p>Contáctame:</p>
        <div class="social-links">
            <a href="https://www.behance.net/antoniagarcs">Behance</a>
            <a href="https://cl.linkedin.com/in/antonia-garc%C3%A9s-solar-909974292">LinkedIn</a>
        </div>
        <p class="copyright">© 2025 Antonia Garcés Solar. Todos los derechos reservados.</p>
    </footer>

</div>

<script src="portafolio.js"></script>
</body>
</html>
