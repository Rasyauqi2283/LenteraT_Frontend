document.addEventListener('DOMContentLoaded', () => {
  const layout = document.querySelector('.layout');
  const toggle = document.getElementById('sidebarToggle');
  const STORAGE_KEY = 'lentera-admin-sidebar-collapsed';

  // Restore persisted state
  const persisted = localStorage.getItem(STORAGE_KEY);
  if (persisted === 'true') {
    layout.classList.add('is-collapsed');
  }

  // Initial icon render
  if (window.feather) {
    window.feather.replace();
  }

  // Toggle logic with subtle flow
  let isAnimating = false;
  const setCollapsed = (collapsed) => {
    if (isAnimating) return;
    isAnimating = true;

    layout.classList.toggle('is-collapsed', collapsed);
    toggle.setAttribute('aria-expanded', String(!collapsed));
    localStorage.setItem(STORAGE_KEY, String(collapsed));

    // Re-render icons after transition for crisp positioning
    const transitionMs = 260;
    setTimeout(() => {
      if (window.feather) {
        window.feather.replace();
      }
      isAnimating = false;
    }, transitionMs);
  };

  toggle.addEventListener('click', () => {
    const collapsed = layout.classList.contains('is-collapsed');
    setCollapsed(!collapsed);
  });
});


