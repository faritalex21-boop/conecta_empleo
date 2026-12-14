const navButtons = document.querySelectorAll('.nav-link');
const screens = document.querySelectorAll('.screen');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
  navButtons.forEach(button => button.classList.toggle('active', button.dataset.screen === id));
  window.scrollTo({top: 0, behavior: 'smooth'});
}
navButtons.forEach(button => button.addEventListener('click', () => showScreen(button.dataset.screen)));

document.querySelectorAll('.apply-btn').forEach(button => {
  button.addEventListener('click', () => {
    button.textContent = 'Postulación registrada ✓';
    button.disabled = true;
    button.classList.add('applied');
    showToast('¡Postulación registrada correctamente!');
  });
});

document.getElementById('student-ai').addEventListener('click', () => {
  document.getElementById('student-message').textContent =
    'La IA simulada encontró 5 oportunidades compatibles. Puedes revisar cada oferta y decidir si deseas postular.';
  showToast('Recomendaciones actualizadas según tu perfil.');
});

document.getElementById('student-search-btn').addEventListener('click', () => {
  const query = document.getElementById('student-search').value.trim();
  showToast(query ? `Mostrando oportunidades relacionadas con: ${query}` : 'Escribe un puesto o área para buscar.');
});

document.getElementById('voice-btn').addEventListener('click', () => {
  const input = document.getElementById('pro-search');
  const status = document.getElementById('voice-status');
  input.value = 'Analista de sistemas con sueldo mayor a S/ 4,000';
  status.textContent = 'Transcripción simulada: “Analista de sistemas con sueldo mayor a S/ 4,000”. Puedes editarla antes de buscar.';
  showToast('Búsqueda por voz simulada. Revisa el texto antes de continuar.');
});
document.getElementById('pro-search-btn').addEventListener('click', () => {
  const query = document.getElementById('pro-search').value.trim();
  showToast(query ? `Búsqueda preparada: ${query}` : 'Escribe un puesto o utiliza la búsqueda por voz.');
});

let compared = 0;
document.querySelectorAll('.compare-btn').forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.classList.toggle('selected');
    button.textContent = selected ? '✓ Agregada para comparar' : '＋ Comparar oferta';
    button.classList.toggle('btn-primary', selected);
    button.classList.toggle('btn-outline', !selected);
    compared += selected ? 1 : -1;
    document.getElementById('compare-count').textContent = `${compared} seleccionada${compared === 1 ? '' : 's'}`;
  });
});

document.getElementById('diagnose-btn').addEventListener('click', () => {
  const sector = document.getElementById('career-select').value;
  const results = {
    datos: ['65%', 'Tus habilidades actuales pueden ayudarte a iniciar una transición hacia análisis de datos. Refuerza conocimientos específicos con una ruta de aprendizaje.'],
    desarrollo: ['58%', 'Puedes acercarte al desarrollo de software fortaleciendo programación, control de versiones y construcción de proyectos.'],
    ciberseguridad: ['52%', 'Puedes explorar ciberseguridad reforzando redes, seguridad de sistemas y buenas prácticas de protección.'],
    gestion: ['72%', 'Tus habilidades de organización y comunicación pueden ser una base para gestión de proyectos. Refuerza planificación y metodologías ágiles.']
  };
  document.getElementById('score').textContent = results[sector][0];
  document.getElementById('diagnosis-text').textContent = results[sector][1];
  showToast('Diagnóstico orientativo actualizado.');
});

document.querySelectorAll('.course-btn').forEach(button => {
  button.addEventListener('click', () => showToast('Curso seleccionado. Esta es una demostración de la plataforma.'));
});
