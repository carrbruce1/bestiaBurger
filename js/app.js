const menu = document.getElementById("menu");
const contCategorias = document.getElementById("categorias");

let categoriaActiva = "";

//  agrupar productos
function agruparCategorias() {
  const categorias = {};

  CONFIG.productos.forEach(p => {
    if (!categorias[p.categoria]) {
      categorias[p.categoria] = [];
    }
    categorias[p.categoria].push(p);
  });

  return categorias;
}

//  icono por categoría
function iconoCategoria(cat) {
  if (cat === "Burger") return "fa-burger";
  if (cat === "Extras") return "fa-bacon";
  return "fa-utensils";
}

//  precios
function generarPrecio(p) {

  if (p.precioChico && p.precioGrande) {
    return `
      <div class="flex gap-4 text-sm">

        <div class="text-right">
          <div class="font-semibold text-red-500">${p.precioChico}</div>
          <div class="text-[10px] text-gray-400">16 oz</div>
        </div>

        <div class="text-right">
          <div class="font-semibold text-red-500">${p.precioGrande}</div>
          <div class="text-[10px] text-gray-400">20 oz</div>
        </div>

      </div>
    `;
  }

  return `<span class="text-red-500 font-semibold">${p.precio || ""}</span>`;
}

//  render categorías
function renderCategorias() {

  contCategorias.innerHTML = CONFIG.categorias.map(cat => `
    <button onclick="cambiarCategoria('${cat}')"
      class="px-5 py-2 rounded-full text-sm whitespace-nowrap font-medium flex items-center gap-2
      ${categoriaActiva === cat 
        ? 'bg-red-500 text-white shadow-md shadow-red-500/30' 
        : 'bg-[#1c1c1c] text-gray-300 border border-white/10 hover:bg-[#2a2a2a]'}
      transition">

      <i class="fa-solid ${iconoCategoria(cat)}"></i>
      ${cat}

    </button>
  `).join("");
}

//  render productos
function renderProductos() {

  const categorias = agruparCategorias();
  const productos = categorias[categoriaActiva] || [];

  //  info especial para burgers
  const infoExtra = categoriaActiva === "Burger" ? `
    
    <div class="bg-[#1c1c1c]/80 border border-white/10 
                rounded-2xl p-4 mb-4 text-center">

      <p class="text-sm text-gray-300">
         Simple <span class="text-red-500 font-semibold">$9.000</span> • 
         Doble <span class="text-red-500 font-semibold">$11.000</span> • 
        Triple <span class="text-red-500 font-semibold">$13.000</span>
      </p>

      <p class="text-xs text-gray-400 mt-2">
        Todos los combos incluyen bebida 🥤
      </p>

    </div>

  ` : "";

  menu.innerHTML = `
    <div class="grid gap-4">

      ${infoExtra}

      ${productos.map(p => `

        <div class="flex items-center gap-4 
                    bg-[#1c1c1c]/80 backdrop-blur 
                    p-4 rounded-2xl border border-white/10
                    hover:scale-[1.02] hover:border-red-500/40 
                    transition">

          <!-- ICONO -->
          <div class="w-20 h-20 rounded-xl flex items-center justify-center 
                      bg-[#2a2a2a] text-red-500 text-3xl shrink-0">
            <i class="fa-solid ${iconoCategoria(p.categoria)}"></i>
          </div>

          <!-- INFO -->
          <div class="flex-1">

            <div class="flex justify-between items-start">

              <div>
                <h4 class="font-semibold text-white">${p.nombre}</h4>
                <p class="text-xs text-gray-400 mt-1">
                  ${p.descripcion || ""}
                </p>
              </div>

              <div class="text-right">
                ${generarPrecio(p)}
              </div>

            </div>

          </div>

        </div>

      `).join("")}

    </div>
  `;
}

//  cambiar categoría
function cambiarCategoria(cat) {
  categoriaActiva = cat;
  renderCategorias();
  renderProductos();
}

//  init
function init() {

  document.getElementById("nombre").textContent = CONFIG.nombre;

  const mensaje = "Hola! Quiero hacer un pedido 👋";
  const wsp = `https://www.instagram.com/bestiaburgers01/`;

  const btnWsp = document.getElementById("btnWsp");
  if (btnWsp) btnWsp.href = wsp;

  const btnHero = document.getElementById("btnHero");
  if (btnHero) btnHero.href = wsp;

  categoriaActiva = CONFIG.categorias[0];

  renderCategorias();
  renderProductos();
}

init();