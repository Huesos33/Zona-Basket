// Función para abrir la barra lateral
function abrirSidebar() {
    document.getElementById('barraSidebar').classList.toggle('activa');
    document.getElementById('overlay').classList.toggle('activa');
}

// Función para cerrar la barra lateral
function cerrarSidebar() {
    document.getElementById('barraSidebar').classList.remove('activa');
    document.getElementById('overlay').classList.remove('activa');
}

// Desplazamiento suave al hacer clic en los enlaces
document.querySelectorAll('.enlaces-sidebar a').forEach(enlace => {
    enlace.addEventListener('click', function(e) {
        e.preventDefault();
        const seccionId = this.getAttribute('href');
        const seccion = document.querySelector(seccionId);
        
        if (seccion) {
            seccion.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Cerrar con tecla Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        cerrarSidebar();
    }
});

// Crear botón "Volver arriba"
const backBtn = document.createElement('button');
backBtn.id = 'backToTop';
backBtn.innerHTML = '↑';
backBtn.setAttribute('aria-label', 'Volver arriba');
backBtn.title = 'Volver arriba';
backBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.body.appendChild(backBtn);

// Mostrar/ocultar al hacer scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backBtn.classList.add('visible');
  } else {
    backBtn.classList.remove('visible');
  }
});

// ===== MODO OSCURO =====

// Función para cambiar el modo oscuro
function cambiarModo() {
    const body = document.body;
    const boton = document.querySelector('.modo');
    
    // Alternar la clase modo-oscuro
    body.classList.toggle('modo-oscuro');
    
    // Guardar la preferencia en localStorage
    if (body.classList.contains('modo-oscuro')) {
        localStorage.setItem('modoOscuro', 'activado');
        boton.textContent = 'Modo Claro';
    } else {
        localStorage.setItem('modoOscuro', 'desactivado');
        boton.textContent = 'Modo Oscuro';
    }
}

// Cargar la preferencia guardada al cargar la página
window.addEventListener('DOMContentLoaded', function() {
    const modoGuardado = localStorage.getItem('modoOscuro');
    const body = document.body;
    const boton = document.querySelector('.modo');
    
    if (modoGuardado === 'activado') {
        body.classList.add('modo-oscuro');
        if (boton) {
            boton.textContent = 'Modo Claro';
        }
    }
});

//Procesar formulario
function procesarFormulario(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const datos = {
        nombre: formData.get('nombre'),
        usuario: formData.get('usuario'),
        email: formData.get('email'),
        posicion: formData.get('posicion'),
        altura: formData.get('altura'),
        nivel: formData.get('nivel'),
        nivelExp: formData.get('nivelExp'),
        disponibilidad: formData.get('disponibilidad')
    };
    
    const posiciones = {
        'base': 'Base',
        'escolta': 'Escolta',
        'alero': 'Alero',
        'alapivot': 'Ala-Pívot',
        'pivot': 'Pívot'
    };

    const niveles = {
        'principiante': 'Principiante',
        'intermedio': 'Intermedio',
        'avanzado': 'Avanzado',
        'profesional': 'Profesional'
    };
    
    const habilidades = formData.getAll('habilidades');
    const jugadores = formData.getAll('jugadores');
    
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `
        <h2>✅ ¡Registro Completado con Éxito!</h2>
        <h3>Bienvenido a Zona Basket, ${datos.nombre}! 🏀</h3>
        
        <div class="info-resultado">
            <p><strong>👤 Usuario:</strong> ${datos.usuario}</p>
            <p><strong>📧 Email:</strong> ${datos.email}</p>
        </div>
        
        <div class="info-resultado">
            <p><strong>🎯 Posición:</strong> ${posiciones[datos.posicion] || 'No especificada'}</p>
            <p><strong>📏 Altura:</strong> ${datos.altura} cm</p>
            <p><strong>💯 Nivel de juego:</strong> ${datos.nivel}/10</p>
            <p><strong>🎖️ Experiencia:</strong> ${niveles[datos.nivelExp] || 'No especificada'}</p>
        </div>
        
        ${habilidades.length > 0 ? `
        <div class="info-resultado">
            <p><strong>✨ Habilidades principales:</strong> ${habilidades.length} seleccionadas</p>
        </div>
        ` : ''}
        
        ${jugadores.length > 0 ? `
        <div class="info-resultado">
            <p><strong>⭐ Jugadores favoritos:</strong> ${jugadores.length} seleccionados</p>
        </div>
        ` : ''}
        
        <p style="margin-top: 25px; font-size: 18px;">
            🎉 ¡Tu perfil ha sido creado! Pronto recibirás recomendaciones<br>
            personalizadas de entrenamiento según tu posición y nivel.
        </p>
    `;
    resultado.style.display = 'block';
    
    setTimeout(() => {
        resultado.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    
    console.log('Datos completos del formulario:', Object.fromEntries(formData));
}


//Calcularora estadísticas
    function calcular() {
      const puntos = parseFloat(document.getElementById('puntos').value) || 0;
      const tirosIntentados = parseFloat(document.getElementById('tirosIntentados').value) || 0;
      const tirosTotales = parseFloat(document.getElementById('tirosTotales').value) || 0;
      const triplesAnotados = parseFloat(document.getElementById('triplesAnotados').value) || 0;
      const triplesIntentados = parseFloat(document.getElementById('triplesIntentados').value) || 0;
      const tirosLibresAnotados = parseFloat(document.getElementById('tirosLibresAnotados').value) || 0;
      const tirosLibresIntentados = parseFloat(document.getElementById('tirosLibresIntentados').value) || 0;
      const rebotes = parseFloat(document.getElementById('rebotes').value) || 0;
      const asistencias = parseFloat(document.getElementById('asistencias').value) || 0;
      const robos = parseFloat(document.getElementById('robos').value) || 0;
      const tapones = parseFloat(document.getElementById('tapones').value) || 0;
      const perdidas = parseFloat(document.getElementById('perdidas').value) || 0;
      
      const porcentajeTiro = tirosIntentados > 0 ? ((tirosTotales / tirosIntentados) * 100).toFixed(1) : 0;
      const porcentajeTriples = triplesIntentados > 0 ? ((triplesAnotados / triplesIntentados) * 100).toFixed(1) : 0;
      const porcentajeTL = tirosLibresIntentados > 0 ? ((tirosLibresAnotados / tirosLibresIntentados) * 100).toFixed(1) : 0;
      
      const eficiencia = puntos + rebotes + asistencias + robos + tapones - (tirosIntentados - tirosTotales - triplesAnotados) - (tirosLibresIntentados - tirosLibresAnotados) - perdidas;
      
      const ratio = perdidas > 0 ? (asistencias / perdidas).toFixed(2) : asistencias;
      
      let evaluacion = '';
      if (eficiencia >= 30) evaluacion = '🌟 Rendimiento Excepcional';
      else if (eficiencia >= 20) evaluacion = '⭐ Muy Buen Rendimiento';
      else if (eficiencia >= 10) evaluacion = '👍 Buen Rendimiento';
      else if (eficiencia >= 0) evaluacion = '✅ Rendimiento Regular';
      else evaluacion = '📉 Necesita Mejorar';
      
      document.getElementById('resultados').innerHTML = `
        <div class="results">
          <h2>Resultados</h2>
          
          <div class="result-item">
            <span class="result-label">Porcentaje de Tiro de Campo</span>
            <span class="result-value">${porcentajeTiro}%</span>
          </div>
          
          <div class="result-item">
            <span class="result-label">Porcentaje de Triples</span>
            <span class="result-value">${porcentajeTriples}%</span>
          </div>
          
          <div class="result-item">
            <span class="result-label">Porcentaje de Tiros Libres</span>
            <span class="result-value">${porcentajeTL}%</span>
          </div>
          
          <div class="result-item">
            <span class="result-label">Eficiencia (EFF)</span>
            <span class="result-value">${eficiencia}</span>
          </div>
          
          <div class="result-item">
            <span class="result-label">Ratio Asistencias/Pérdidas</span>
            <span class="result-value">${ratio}</span>
          </div>
          
          <div class="explanation">
            <h3>${evaluacion}</h3>
            <p><strong>Eficiencia (EFF):</strong> Es una métrica que combina todas las estadísticas positivas y negativas en un solo número. Un EFF de 30+ es excepcional en la NBA.</p>
            <p><strong>Ratio A/P:</strong> Mide cuántas asistencias das por cada pérdida. Un ratio superior a 2:1 es excelente.</p>
            <p><strong>Porcentajes:</strong> En la NBA, un buen %TC es ~45%, %3P ~35% y %TL ~75%.</p>
          </div>
        </div>
      `;
    }
    
    function limpiar() {
      document.querySelectorAll('input').forEach(input => input.value = 0);
      document.getElementById('resultados').innerHTML = '';
    }