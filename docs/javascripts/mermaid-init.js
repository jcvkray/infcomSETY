document.addEventListener('DOMContentLoaded', () => {
  if (window.mermaid) {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'base',
      themeVariables: {
        primaryColor: '#d7cfbf',
        primaryTextColor: '#29251f',
        primaryBorderColor: '#858248',
        lineColor: '#858248',
        secondaryColor: '#eee9df',
        tertiaryColor: '#f8f5ee',
        fontFamily: 'Inter, Arial, sans-serif'
      }
    });
  }
});
