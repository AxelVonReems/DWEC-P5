const $mainGrid = $('#character-grid');
const $paginationControls = $('#pagination-controls');
const $headerSearchForm = $('#header-search-form');
const $headerSearchInput = $('#header-search-input');

const $modal = new bootstrap.Modal(document.getElementById('character-modal'));
const $modalTitle = $('#modal-label');
const $modalBody = $('#modal-body-content');

let mainCurrentSearch = "";
let debounceTimer;

// Función para crear las tarjetas de personajes
function renderCharacterCard(character) {
  return `
    <div class="col">
      <div class="card character-card h-100" data-id="${character.id}">
        <img src="${character.image}" class="card-img-top" alt="${character.name}">
        <div class="card-body text-center">
          <h5 class="card-title">${character.name}</h5>
        </div>
      </div>
    </div>
  `;
}

// Función para manejar la paginación 
function renderPagination(info, currentPage) {
  $paginationControls.empty();

  const totalPages = info.pages;

  if (totalPages <= 1) return;

  const prevDisabled = !info.prev ? 'disabled' : '';
  $paginationControls.append(`
    <li class="page-item ${prevDisabled}">
      <a class="page-link" href="#" data-page="${currentPage - 1}"> << </a>
    </li>
  `);

  const maxPagesToShow = 3;
  let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
  let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

  if (endPage === totalPages) {
    startPage = Math.max(1, totalPages - maxPagesToShow + 1);
  }
  if (startPage === 1) {
    endPage = Math.min(totalPages, maxPagesToShow);
  }

  if (startPage > 1) {
    $paginationControls.append('<li class="page-item"><a class="page-link" href="#" data-page="1">1</a></li>');
    if (startPage > 2) {
      $paginationControls.append('<li class="page-item disabled"><span class="page-link">...</span></li>');
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    $paginationControls.append(`
      <li class="page-item ${i === currentPage ? 'active' : ''}">
        <a class="page-link" href="#" data-page="${i}">${i}</a>
      </li>
    `);
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      $paginationControls.append('<li class="page-item disabled"><span class="page-link">...</span></li>');
    }
    $paginationControls.append(`<li class="page-item"><a class="page-link" href="#" data-page="${totalPages}">${totalPages}</a></li>`);
  }

  const nextDisabled = !info.next ? 'disabled' : '';
  $paginationControls.append(`
    <li class="page-item ${nextDisabled}">
      <a class="page-link" href="#" data-page="${currentPage + 1}"> >> </a>
    </li>
  `);
}

// Función para obtener y mostrar los personajes
function fetchAndDisplayMain(page = 1, searchQuery = "") {
  $mainGrid.empty().html("<h3 class='text-white-50'>Cargando...</h3>");
  $paginationControls.empty();

  const API_URL = "https://rickandmortyapi.com/api/character/";
  let params = {
    page: page,
    name: searchQuery
  };

  $.get(API_URL, params)
    .done(function(data) {
      $mainGrid.empty();

      data.results.forEach(function(character) {
        const cardHtml = renderCharacterCard(character);
        $mainGrid.append(cardHtml);
      });

      mainCurrentSearch = searchQuery;
      renderPagination(data.info, page);

    })
    .fail(function() {
      $mainGrid.empty().html("<h3 class='text-danger'>Error: No se encontraron personajes.</h3>");
    });
}

// Función para manejar la paginación
function setupMainPaginationHandler() {
  $paginationControls.on('click', 'a', function(e) {
    e.preventDefault(); 

    const $link = $(this);
    const $item = $link.closest('.page-item');

    if ($item.hasClass('disabled') || $item.hasClass('active')) {
      return; 
    }

    const page = parseInt($link.data('page'));
    if (isNaN(page) || page < 1) return;

    fetchAndDisplayMain(page, mainCurrentSearch);
  });
}

// Función para manejar los inputs de la busqueda
function setupSearchInput() {
  $headerSearchForm.on('submit', function(e) {
    e.preventDefault();
  });
  
  $headerSearchInput.on('keyup', function() {
    clearTimeout(debounceTimer);

    const searchQuery = $(this).val();

    debounceTimer = setTimeout(function() {
      fetchAndDisplayMain(1, searchQuery);
    }, 1000);
  });
}

// Función para manejar el bloque modal
function fetchAndShowModal(characterId) {
  $modalTitle.text('Cargando...');
  $modalBody.html('<p class="text-white-50 text-center">Cargando detalles del personaje...</p>');
  $modal.show();

  const API_URL = `https://rickandmortyapi.com/api/character/${characterId}`;

  $.get(API_URL)
    .done(function(character) {

      const statusClass = character.status.toLowerCase();

      const modalHtml = `
        <div class="row g-4">
          <div class="col-md-5 text-center">
            <img src="${character.image}" class="img-fluid" alt="${character.name}">
          </div>
          <div class="col-md-7">
            <ul class="list-group list-group-flush">
              <li class="list-group-item">
                <strong>Estado:</strong> 
                <span class="status-dot ${statusClass}"></span>
                ${character.status}
              </li>
              <li class="list-group-item">
                <strong>Especie:</strong> ${character.species}
              </li>
              <li class="list-group-item">
                <strong>Género:</strong> ${character.gender}
              </li>
              <li class="list-group-item">
                <strong>Origen:</strong> ${character.origin.name}
              </li>
              <li class="list-group-item">
                <strong>Última ubicación:</strong> ${character.location.name}
              </li>
            </ul>
          </div>
        </div>
      `;

      $modalTitle.text(character.name);
      $modalBody.html(modalHtml);

    })
    .fail(function() {
      $modalTitle.text('Error');
      $modalBody.html('<p class="text-danger text-center">No se pudieron cargar los detalles.</p>');
    });
}

// Función para iniciar el modal si el personaje existe
function setupModalTrigger() {
  $mainGrid.on('click', '.character-card', function() {
    const characterId = $(this).data('id');
    
    if (characterId) {
      fetchAndShowModal(characterId);
    }
  });
}

fetchAndDisplayMain(1, "");
setupMainPaginationHandler();
setupSearchInput();
setupModalTrigger();