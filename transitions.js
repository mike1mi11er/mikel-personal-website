(() => {
  // Cross-document view transitions handle navigation where supported. Other
  // browsers navigate immediately and use the destination's entrance motion.
  window.navigateWithTransition = url => { window.location.href = url; };
})();
