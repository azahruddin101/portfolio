export const scrollToSection = (sectionId, setIsMenuOpen) => {
    if (setIsMenuOpen) {
      setIsMenuOpen(false);
    }
    // Small delay to ensure menu closes first
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };
