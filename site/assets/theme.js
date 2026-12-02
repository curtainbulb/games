try {
  const theme = localStorage.getItem('canon_vault_theme_v1');
  if (['ember', 'midnight', 'evergreen'].includes(theme)) document.documentElement.dataset.theme = theme;
} catch {
  // The default theme still loads before the stylesheet if storage is blocked.
}
