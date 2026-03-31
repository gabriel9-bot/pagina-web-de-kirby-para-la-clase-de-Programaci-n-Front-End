// Simple helper to toggle the accessible theme
function enableAccessibleTheme() {
  document.documentElement.setAttribute('data-theme', 'accesible');
}

function disableAccessibleTheme() {
  document.documentElement.removeAttribute('data-theme');
}

function toggleAccessibleTheme() {
  if (document.documentElement.getAttribute('data-theme') === 'accesible') {
    disableAccessibleTheme();
  } else {
    enableAccessibleTheme();
  }
}

// Expose to window for easy use from console/buttons
window.enableAccessibleTheme = enableAccessibleTheme;
window.disableAccessibleTheme = disableAccessibleTheme;
window.toggleAccessibleTheme = toggleAccessibleTheme;

// Update toggle button state (aria-pressed and label) when theme changes
function updateToggleButton() {
  const btn = document.getElementById('toggle-theme');
  if (!btn) return;
  const active = document.documentElement.getAttribute('data-theme') === 'accesible';
  btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  btn.textContent = active ? 'Tema accesible (activo)' : 'Tema accesible';
}

// Attach listener and initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('toggle-theme');
  if (btn) {
    btn.addEventListener('click', function () {
      toggleAccessibleTheme();
      updateToggleButton();
    });
  }
  // Initialize state on load
  updateToggleButton();
});
