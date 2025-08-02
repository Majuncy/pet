  document.addEventListener('DOMContentLoaded', () => {
    const toggles = document.querySelectorAll('.dropbtn');
    const menus = document.querySelectorAll('.mega-menu');

    toggles.forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const targetMenu = toggle.getAttribute('data-menu');

        menus.forEach(menu => {
          if (menu.getAttribute('data-menu') === targetMenu) {
            menu.classList.toggle('show');
          } else {
            menu.classList.remove('show');
          }
        });
      });
    });

    window.addEventListener('click', (e) => {
      if (![...toggles].some(btn => btn.contains(e.target)) && 
          ![...menus].some(menu => menu.contains(e.target))) {
        menus.forEach(menu => menu.classList.remove('show'));
      }
    });
  });

  const dogBtn = document.getElementById("dogBtn");
  const catBtn = document.getElementById("catBtn");
  const dogImages = document.getElementById("dogImages");
  const catImages = document.getElementById("catImages");

  dogBtn.addEventListener("click", () => {
    dogBtn.classList.add("active");
    catBtn.classList.remove("active");
    dogImages.classList.remove("hidden");
    catImages.classList.add("hidden");
  });

  catBtn.addEventListener("click", () => {
    catBtn.classList.add("active");
    dogBtn.classList.remove("active");
    catImages.classList.remove("hidden");
    dogImages.classList.add("hidden");
  });

