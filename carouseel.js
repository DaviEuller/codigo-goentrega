 const arrow1 = document.getElementById("arrow1");
  const arrow0 = document.getElementById("arrow0");
  const carrousel = document.getElementById("carousell_div_2");

  let id = 0;

  const imagens = [
    "public/Captura de tela 2025-12-14 214037.png",
    "public/Captura de tela 2025-12-14 214828.png"
  ];

  const renderCarrousel = () => {
    carrousel.innerHTML = `
      <img id="img-container" src="${imagens[id]}" alt="">
    `;
  };

  // render inicial
  renderCarrousel();

  arrow0.addEventListener('click', () => {
    id = id === 0 ? imagens.length - 1 : id - 1;
    renderCarrousel();
  });

  arrow1.addEventListener('click', () => {
    id = id === imagens.length - 1 ? 0 : id + 1;
    renderCarrousel();
  });