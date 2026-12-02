const PRODUCT_IMAGES = {
  keyboard: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20260%22%20width%3D%22400%22%20height%3D%22260%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23122636%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23080e16%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22400%22%20height%3D%22260%22%20fill%3D%22url%28%23bg%29%22/%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22212%22%20rx%3D%22135%22%20ry%3D%2214%22%20fill%3D%22%23000%22%20opacity%3D%220.45%22/%3E%3Crect%20x%3D%2242%22%20y%3D%2272%22%20width%3D%22316%22%20height%3D%22118%22%20rx%3D%2216%22%20fill%3D%22%231c2838%22%20stroke%3D%22%23486682%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%2252%22%20y%3D%2280%22%20width%3D%22296%22%20height%3D%2298%22%20rx%3D%2211%22%20fill%3D%22%230d141e%22/%3E%3Crect%20x%3D%2268%22%20y%3D%22183%22%20width%3D%22264%22%20height%3D%224%22%20rx%3D%222%22%20fill%3D%22%2322d3ee%22/%3E%3Cg%20fill%3D%22%231e2b3c%22%20stroke%3D%22%233a5068%22%3E%3Crect%20x%3D%2262%22%20y%3D%2292%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%2290%22%20y%3D%2292%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22118%22%20y%3D%2292%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22146%22%20y%3D%2292%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22174%22%20y%3D%2292%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22202%22%20y%3D%2292%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22230%22%20y%3D%2292%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22258%22%20y%3D%2292%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22286%22%20y%3D%2292%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22314%22%20y%3D%2292%22%20width%3D%2230%22%20height%3D%2221%22%20rx%3D%224%22%20fill%3D%22%23133a4a%22%20stroke%3D%22%2322d3ee%22/%3E%3Crect%20x%3D%2262%22%20y%3D%22118%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%2290%22%20y%3D%22118%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22118%22%20y%3D%22118%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22146%22%20y%3D%22118%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22174%22%20y%3D%22118%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22202%22%20y%3D%22118%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22230%22%20y%3D%22118%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22258%22%20y%3D%22118%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22286%22%20y%3D%22118%22%20width%3D%2223%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22314%22%20y%3D%22118%22%20width%3D%2230%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%2262%22%20y%3D%22144%22%20width%3D%2238%22%20height%3D%2221%22%20rx%3D%224%22%20fill%3D%22%23133a4a%22%20stroke%3D%22%2322d3ee%22/%3E%3Crect%20x%3D%22105%22%20y%3D%22144%22%20width%3D%22132%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22242%22%20y%3D%22144%22%20width%3D%2228%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22275%22%20y%3D%22144%22%20width%3D%2228%22%20height%3D%2221%22%20rx%3D%224%22/%3E%3Crect%20x%3D%22308%22%20y%3D%22144%22%20width%3D%2236%22%20height%3D%2221%22%20rx%3D%224%22%20fill%3D%22%23133a4a%22%20stroke%3D%22%2322d3ee%22/%3E%3C/g%3E%3C/svg%3E',
  mouse: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20260%22%20width%3D%22400%22%20height%3D%22260%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23122238%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23080d16%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22400%22%20height%3D%22260%22%20fill%3D%22url%28%23bg%29%22/%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22220%22%20rx%3D%2275%22%20ry%3D%2210%22%20fill%3D%22%23000%22%20opacity%3D%220.45%22/%3E%3Crect%20x%3D%22146%22%20y%3D%2236%22%20width%3D%22108%22%20height%3D%22178%22%20rx%3D%2254%22%20fill%3D%22%23223042%22%20stroke%3D%22%2352708e%22%20stroke-width%3D%222%22/%3E%3Cline%20x1%3D%22200%22%20y1%3D%2238%22%20x2%3D%22200%22%20y2%3D%22108%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22/%3E%3Cline%20x1%3D%22148%22%20y1%3D%22108%22%20x2%3D%22252%22%20y2%3D%22108%22%20stroke%3D%22%23344a62%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%22192%22%20y%3D%2264%22%20width%3D%2216%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22%230d141e%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22/%3E%3Cpath%20d%3D%22M164%20176%20Q200%20198%20236%20176%22%20fill%3D%22none%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22/%3E%3C/svg%3E',
  headset: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20260%22%20width%3D%22400%22%20height%3D%22260%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23201c38%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23090d16%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22400%22%20height%3D%22260%22%20fill%3D%22url%28%23bg%29%22/%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22222%22%20rx%3D%22105%22%20ry%3D%229%22%20fill%3D%22%23000%22%20opacity%3D%220.45%22/%3E%3Cpath%20d%3D%22M114%20136%20A86%2074%200%200%201%20286%20136%22%20fill%3D%22none%22%20stroke%3D%22%23425872%22%20stroke-width%3D%2214%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M123%20136%20A77%2066%200%200%201%20277%20136%22%20fill%3D%22none%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%2290%22%20y%3D%22124%22%20width%3D%2244%22%20height%3D%2278%22%20rx%3D%2218%22%20fill%3D%22%231c2838%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%22100%22%20y%3D%22134%22%20width%3D%2224%22%20height%3D%2258%22%20rx%3D%2210%22%20fill%3D%22%230e151f%22/%3E%3Crect%20x%3D%22266%22%20y%3D%22124%22%20width%3D%2244%22%20height%3D%2278%22%20rx%3D%2218%22%20fill%3D%22%231c2838%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%22276%22%20y%3D%22134%22%20width%3D%2224%22%20height%3D%2258%22%20rx%3D%2210%22%20fill%3D%22%230e151f%22/%3E%3Cpath%20d%3D%22M112%20198%20Q128%20225%20168%20223%22%20fill%3D%22none%22%20stroke%3D%22%2348607a%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22/%3E%3Ccircle%20cx%3D%22169%22%20cy%3D%22223%22%20r%3D%227%22%20fill%3D%22%2322d3ee%22/%3E%3C/svg%3E',
  mat: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20260%22%20width%3D%22400%22%20height%3D%22260%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23102830%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23080e16%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22400%22%20height%3D%22260%22%20fill%3D%22url%28%23bg%29%22/%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22212%22%20rx%3D%22135%22%20ry%3D%2214%22%20fill%3D%22%23000%22%20opacity%3D%220.45%22/%3E%3Cpolygon%20points%3D%2246%2C178%20354%2C178%20322%2C92%2078%2C92%22%20fill%3D%22%23162230%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22/%3E%3Cpolygon%20points%3D%2258%2C170%20342%2C170%20315%2C100%2085%2C100%22%20fill%3D%22%230c131d%22%20stroke%3D%22%232c425a%22%20stroke-width%3D%221.5%22/%3E%3Cline%20x1%3D%2295%22%20y1%3D%22135%22%20x2%3D%22250%22%20y2%3D%22135%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22%20stroke-dasharray%3D%228%208%22/%3E%3Ccircle%20cx%3D%22278%22%20cy%3D%22135%22%20r%3D%2214%22%20fill%3D%22%231c2d40%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22/%3E%3C/svg%3E',
  caps: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20260%22%20width%3D%22400%22%20height%3D%22260%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23261a3a%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23090d16%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22400%22%20height%3D%22260%22%20fill%3D%22url%28%23bg%29%22/%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22214%22%20rx%3D%22125%22%20ry%3D%2212%22%20fill%3D%22%23000%22%20opacity%3D%220.45%22/%3E%3Crect%20x%3D%2282%22%20y%3D%2266%22%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2211%22%20fill%3D%22%23163242%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%2291%22%20y%3D%2273%22%20width%3D%2246%22%20height%3D%2241%22%20rx%3D%226%22%20fill%3D%22%231e4458%22/%3E%3Crect%20x%3D%22168%22%20y%3D%2266%22%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2211%22%20fill%3D%22%232b1e42%22%20stroke%3D%22%23c084fc%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%22177%22%20y%3D%2273%22%20width%3D%2246%22%20height%3D%2241%22%20rx%3D%226%22%20fill%3D%22%233b295c%22/%3E%3Crect%20x%3D%22254%22%20y%3D%2266%22%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2211%22%20fill%3D%22%23153832%22%20stroke%3D%22%2334d399%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%22263%22%20y%3D%2273%22%20width%3D%2246%22%20height%3D%2241%22%20rx%3D%226%22%20fill%3D%22%231d4d45%22/%3E%3Crect%20x%3D%22125%22%20y%3D%22142%22%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2211%22%20fill%3D%22%232c243b%22%20stroke%3D%22%23fde047%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%22134%22%20y%3D%22149%22%20width%3D%2246%22%20height%3D%2241%22%20rx%3D%226%22%20fill%3D%22%233f3454%22/%3E%3Crect%20x%3D%22211%22%20y%3D%22142%22%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2211%22%20fill%3D%22%231b293b%22%20stroke%3D%22%2338bdf8%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%22220%22%20y%3D%22149%22%20width%3D%2246%22%20height%3D%2241%22%20rx%3D%226%22%20fill%3D%22%23253952%22/%3E%3C/svg%3E',
  stand: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20260%22%20width%3D%22400%22%20height%3D%22260%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23162630%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23080e16%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22400%22%20height%3D%22260%22%20fill%3D%22url%28%23bg%29%22/%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22218%22%20rx%3D%2295%22%20ry%3D%229%22%20fill%3D%22%23000%22%20opacity%3D%220.45%22/%3E%3Crect%20x%3D%22114%22%20y%3D%22198%22%20width%3D%22172%22%20height%3D%2214%22%20rx%3D%226%22%20fill%3D%22%2333485e%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22/%3E%3Crect%20x%3D%22190%22%20y%3D%2278%22%20width%3D%2220%22%20height%3D%22120%22%20rx%3D%224%22%20fill%3D%22%23243445%22%20stroke%3D%22%2347627d%22%20stroke-width%3D%222%22/%3E%3Cpolygon%20points%3D%22132%2C56%20268%2C56%20246%2C86%20154%2C86%22%20fill%3D%22%231d2c3b%22%20stroke%3D%22%2322d3ee%22%20stroke-width%3D%222%22/%3E%3C/svg%3E'
};

const DEFAULT_PRODUCTS = [
  { id: 1, name: 'Teclado Mecânico K87', category: 'Teclados', price: 389.90, rating: 4.8, reviews: 128, note: 'Switch Red • Layout TKL compacto', img: PRODUCT_IMAGES.keyboard, alt: 'Teclado mecânico compacto escuro sem teclado numérico, com teclas em tons de grafite e iluminação ciano na borda inferior.' },
  { id: 2, name: 'Teclado RGB TKL', category: 'Teclados', price: 459.90, rating: 4.9, reviews: 96, note: 'Hot-swappable • Iluminação por tecla', img: PRODUCT_IMAGES.keyboard, alt: 'Teclado mecânico TKL com teclas hot-swappable, acabamento escuro e destaque luminoso ciano nas teclas principais.' },
  { id: 3, name: 'Mouse Gamer Pulse', category: 'Mouses', price: 219.90, rating: 4.7, reviews: 74, note: 'Sensor óptico 26K DPI • 63g', img: PRODUCT_IMAGES.mouse, alt: 'Mouse gamer simétrico ergonômico em tom grafite escuro, com roda de rolagem central em destaque ciano e curva iluminada na base.' },
  { id: 4, name: 'Mouse Wireless Pro', category: 'Mouses', price: 279.90, rating: 4.6, reviews: 61, note: 'Sem fio 2.4GHz + Bluetooth • Bateria 70h', img: PRODUCT_IMAGES.mouse, alt: 'Mouse sem fio de formato arredondado em grafite fosco, com detalhes em ciano e design leve sem cabos.' },
  { id: 5, name: 'Headset Studio X', category: 'Acessórios', price: 329.90, rating: 4.8, reviews: 88, note: 'Drivers 50mm • Microfone removível', img: PRODUCT_IMAGES.headset, alt: 'Headset circumaural preto com arco acolchoado, almofadas ovais contornadas em ciano e microfone curvo na concha esquerda.' },
  { id: 6, name: 'Mousepad Extended', category: 'Acessórios', price: 119.90, rating: 4.5, reviews: 52, note: '900x400mm • Base emborrachada antiderrapante', img: PRODUCT_IMAGES.mat, alt: 'Mousepad estendido de mesa em formato retangular com borda ciano, superfície escura e marcação circular de precisão.' },
  { id: 7, name: 'Keycaps Aurora', category: 'Acessórios', price: 149.90, rating: 4.9, reviews: 43, note: 'PBT Double-Shot • Perfil Cherry', img: PRODUCT_IMAGES.caps, alt: 'Conjunto de cinco teclas avulsas de reposição em cores variadas com bordas em ciano, lilás, verde, amarelo e azul.' },
  { id: 8, name: 'Suporte Desk Stand', category: 'Acessórios', price: 89.90, rating: 4.4, reviews: 29, note: 'Alumínio anodizado • Organização vertical', img: PRODUCT_IMAGES.stand, alt: 'Suporte vertical de mesa em alumínio escuro com base plana estável, haste central e apoio superior com contorno ciano.' }
];

const STORAGE_KEYS = {
  products: 'keyvault_products_v5',
  cart: 'keyvault_cart_v5',
  prefs: 'keyvault_prefs_v5'
};

let products = JSON.parse(localStorage.getItem(STORAGE_KEYS.products)) || structuredClone(DEFAULT_PRODUCTS);
let cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.cart)) || [];
let prefs = JSON.parse(localStorage.getItem(STORAGE_KEYS.prefs)) || {
  fontSize: 16,
  highContrast: false,
  reduceMotion: false,
  moreSpacing: false
};

let activeCategory = 'Todos';
let lastRemoved = null;
let toastTimer = null;
let lastTriggerEl = null;

const grid = document.querySelector('#product-grid');
const search = document.querySelector('#search');
const sort = document.querySelector('#sort');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-state');
const announcer = document.querySelector('#announcer');
const alertAnnouncer = document.querySelector('#alert-announcer');
const restoreDefaultsBtn = document.querySelector('#restore-defaults');

const formatBRL = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function announce(msg, urgent = false) {
  const target = urgent ? alertAnnouncer : announcer;
  target.textContent = '';
  requestAnimationFrame(() => {
    target.textContent = msg;
  });
}

function showToast(msg, canUndo = false) {
  const toast = document.querySelector('#toast');
  const toastMsg = document.querySelector('#toast-msg');
  const undoBtn = document.querySelector('#toast-undo');

  toastMsg.textContent = msg;
  undoBtn.hidden = !canUndo;
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 6000);
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(prefs));
}

function updateStats() {
  const listTotal = products.reduce((acc, p) => acc + p.price, 0);
  const cartQty = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  document.querySelector('#stat-items').textContent = `${products.length}`;
  document.querySelector('#stat-total').textContent = formatBRL(listTotal);
  document.querySelector('#stat-cart').textContent = formatBRL(cartTotal);

  const cartCountEl = document.querySelector('#cart-count');
  cartCountEl.textContent = `${cartQty}`;
  document.querySelector('#open-cart').setAttribute(
    'aria-label',
    `Abrir carrinho, ${cartQty} ${cartQty === 1 ? 'item' : 'itens'}, subtotal ${formatBRL(cartTotal)}`
  );

  restoreDefaultsBtn.hidden = products.length === DEFAULT_PRODUCTS.length &&
    products.every((p, idx) => p.id === DEFAULT_PRODUCTS[idx]?.id);
}

function renderProducts() {
  const q = search.value.trim().toLocaleLowerCase('pt-BR');
  let filtered = products.filter((p) => {
    const matchCat = activeCategory === 'Todos' || p.category === activeCategory;
    const matchQuery = p.name.toLocaleLowerCase('pt-BR').includes(q) ||
      (p.note && p.note.toLocaleLowerCase('pt-BR').includes(q));
    return matchCat && matchQuery;
  });

  const mode = sort.value;
  filtered.sort((a, b) => {
    if (mode === 'price-asc') return a.price - b.price;
    if (mode === 'price-desc') return b.price - a.price;
    if (mode === 'rating') return b.rating - a.rating;
    if (mode === 'name') return a.name.localeCompare(b.name, 'pt-BR');
    return a.id - b.id;
  });

  grid.innerHTML = filtered.map((p) => {
    const inCart = cart.find((c) => c.id === p.id);
    const cartBadgeText = inCart ? ` (no carrinho: ${inCart.qty})` : '';
    const ratingFormatted = String(p.rating).replace('.', ',');
    return `
      <article class="product-card" data-id="${p.id}">
        <div class="product-art">
          <img src="${p.img || PRODUCT_IMAGES.keyboard}" alt="${p.alt}" loading="lazy">
        </div>
        <div class="product-info">
          <p class="category"><span class="sr-only">Categoria: </span>${p.category.toUpperCase()}</p>
          <h3>${p.name}</h3>
          ${p.note ? `<p class="product-note"><span class="sr-only">Detalhes: </span>${p.note}</p>` : ''}
          <p class="rating" aria-label="Avaliação ${ratingFormatted} de 5 estrelas, ${p.reviews} avaliações">
            <span aria-hidden="true">★</span> ${ratingFormatted} <span>(${p.reviews} avaliações)</span>
          </p>
          <p class="price"><span class="sr-only">Preço: </span>${formatBRL(p.price)}</p>
          <div class="card-actions">
            <button class="add-cart" type="button" data-action="add" data-id="${p.id}" aria-label="Adicionar ${p.name} ao carrinho, ${formatBRL(p.price)}${cartBadgeText}">
              Adicionar ao carrinho${inCart ? ` (${inCart.qty})` : ''}
            </button>
            <button class="remove" type="button" data-action="remove" data-id="${p.id}" aria-label="Remover ${p.name} da lista de desejos">
              Remover da lista
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  const summaryText = `${filtered.length} ${filtered.length === 1 ? 'produto encontrado' : 'produtos encontrados'}${activeCategory !== 'Todos' ? ` na categoria ${activeCategory}` : ''}${q ? ` para "${search.value.trim()}"` : ''}.`;
  count.textContent = summaryText;
  empty.hidden = filtered.length !== 0;
  updateStats();
}

function renderCart() {
  const container = document.querySelector('#cart-items');
  const subtotalEl = document.querySelector('#cart-subtotal');

  if (cart.length === 0) {
    container.innerHTML = `<p class="cart-empty">Seu carrinho está vazio. Adicione itens da sua lista de desejos.</p>`;
    subtotalEl.textContent = formatBRL(0);
    updateStats();
    return;
  }

  container.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>${formatBRL(item.price)} cada — Total: ${formatBRL(item.price * item.qty)}</p>
      </div>
      <div class="qty-controls" role="group" aria-label="Quantidade de ${item.name}">
        <button class="qty-btn" type="button" data-cart-action="dec" data-id="${item.id}" aria-label="Diminuir quantidade de ${item.name}, atual ${item.qty}">−</button>
        <span class="qty-value" aria-label="Quantidade atual: ${item.qty}">${item.qty}</span>
        <button class="qty-btn" type="button" data-cart-action="inc" data-id="${item.id}" aria-label="Aumentar quantidade de ${item.name}, atual ${item.qty}">+</button>
      </div>
    </div>
  `).join('');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  subtotalEl.textContent = formatBRL(subtotal);
  updateStats();
}

grid.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const product = products.find((p) => p.id === id);
  if (!product) return;

  if (btn.dataset.action === 'add') {
    const existing = cart.find((c) => c.id === id);
    const newQty = existing ? existing.qty + 1 : 1;
    if (existing) {
      existing.qty = newQty;
    } else {
      cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }
    saveState();
    renderCart();
    renderProducts();
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    announce(`${product.name} adicionado ao carrinho. Agora há ${newQty} deste item e ${totalQty} ${totalQty === 1 ? 'item' : 'itens'} no total.`);
    showToast(`${product.name} adicionado ao carrinho.`);
  }

  if (btn.dataset.action === 'remove') {
    const index = products.findIndex((p) => p.id === id);
    lastRemoved = { product, index };
    products.splice(index, 1);
    saveState();
    renderProducts();
    announce(`${product.name} removido da lista de desejos. Pressione o botão Desfazer para restaurar.`, true);
    showToast(`${product.name} removido da lista.`, true);
  }
});

document.querySelector('#toast-undo').addEventListener('click', () => {
  if (!lastRemoved) return;
  products.splice(lastRemoved.index, 0, lastRemoved.product);
  saveState();
  renderProducts();
  announce(`${lastRemoved.product.name} restaurado para a lista de desejos.`, true);
  lastRemoved = null;
  document.querySelector('#toast').hidden = true;
});

document.querySelectorAll('.filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCategory = btn.dataset.category;
    document.querySelectorAll('.filter').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderProducts();
    announce(`Filtro ${activeCategory} aplicado. ${count.textContent}`);
  });
});

let searchTimer = null;
search.addEventListener('input', () => {
  renderProducts();
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    announce(count.textContent);
  }, 350);
});

sort.addEventListener('change', () => {
  renderProducts();
  const chosenLabel = sort.options[sort.selectedIndex]?.text || '';
  announce(`Ordenado por ${chosenLabel}. ${count.textContent}`);
});

document.querySelector('#clear-filters').addEventListener('click', () => {
  search.value = '';
  activeCategory = 'Todos';
  document.querySelectorAll('.filter').forEach((b) => {
    const isAll = b.dataset.category === 'Todos';
    b.classList.toggle('active', isAll);
    b.setAttribute('aria-pressed', String(isAll));
  });
  renderProducts();
  search.focus();
  announce(`Busca e filtros limpos. ${count.textContent}`);
});

restoreDefaultsBtn.addEventListener('click', () => {
  products = structuredClone(DEFAULT_PRODUCTS);
  saveState();
  renderProducts();
  announce('Lista de produtos padrão restaurada.', true);
  showToast('Itens padrão restaurados.');
});

// Gerenciamento de foco em diálogos
function openAccessibleDialog(dialogEl, triggerEl) {
  lastTriggerEl = triggerEl || document.activeElement;
  dialogEl.showModal();
  const focusTarget = dialogEl.querySelector('input, select, button.icon-close, button');
  if (focusTarget) {
    requestAnimationFrame(() => focusTarget.focus());
  }
}

function closeAccessibleDialog(dialogEl) {
  if (dialogEl.open) dialogEl.close();
  if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
    requestAnimationFrame(() => lastTriggerEl.focus());
  }
}

const cartDrawer = document.querySelector('#cart-drawer');
document.querySelector('#open-cart').addEventListener('click', (e) => {
  renderCart();
  openAccessibleDialog(cartDrawer, e.currentTarget);
  announce('Janela Meu Carrinho aberta.');
});

document.querySelector('#cart-items').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-cart-action]');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const idx = cart.findIndex((c) => c.id === id);
  if (idx === -1) return;

  const itemName = cart[idx].name;
  if (btn.dataset.cartAction === 'inc') {
    cart[idx].qty += 1;
    announce(`Quantidade de ${itemName} aumentada para ${cart[idx].qty}. Subtotal ${document.querySelector('#cart-subtotal').textContent}.`);
  } else {
    cart[idx].qty -= 1;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
      announce(`${itemName} removido do carrinho. Subtotal ${document.querySelector('#cart-subtotal').textContent}.`);
    } else {
      announce(`Quantidade de ${itemName} diminuída para ${cart[idx].qty}. Subtotal ${document.querySelector('#cart-subtotal').textContent}.`);
    }
  }
  saveState();
  renderCart();
  renderProducts();
});

document.querySelector('#clear-cart').addEventListener('click', () => {
  cart = [];
  saveState();
  renderCart();
  renderProducts();
  announce('Carrinho esvaziado.', true);
});

document.querySelector('#checkout-btn').addEventListener('click', () => {
  if (cart.length === 0) {
    announce('Seu carrinho está vazio. Adicione itens antes de simular o pedido.', true);
    showToast('Adicione itens antes de simular o pedido.');
    return;
  }
  cart = [];
  saveState();
  renderCart();
  renderProducts();
  closeAccessibleDialog(cartDrawer);
  announce('Pedido demonstrativo concluído com sucesso.', true);
  showToast('Pedido demonstrativo simulado com sucesso!');
});

const addModal = document.querySelector('#add-modal');
document.querySelector('#open-add-modal').addEventListener('click', (e) => {
  openAccessibleDialog(addModal, e.currentTarget);
  announce('Janela Adicionar item à lista de desejos aberta.');
});

document.querySelector('#add-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.querySelector('#new-name').value.trim();
  const category = document.querySelector('#new-category').value;
  const price = parseFloat(document.querySelector('#new-price').value);
  const note = document.querySelector('#new-note').value.trim();

  if (!name || isNaN(price) || price <= 0) {
    announce('Preencha o nome e um preço válido maior que zero.', true);
    return;
  }

  const imgMap = { Teclados: PRODUCT_IMAGES.keyboard, Mouses: PRODUCT_IMAGES.mouse, Acessórios: PRODUCT_IMAGES.stand };
  const newItem = {
    id: Date.now(),
    name,
    category,
    price,
    rating: 5.0,
    reviews: 1,
    note: note || 'Adicionado manualmente',
    img: imgMap[category] || PRODUCT_IMAGES.stand,
    alt: `${name} da categoria ${category}, ${note || 'item adicionado manualmente à lista de desejos'}.`
  };

  products.unshift(newItem);
  saveState();
  renderProducts();
  e.target.reset();
  closeAccessibleDialog(addModal);
  announce(`${name} adicionado à lista de desejos.`, true);
  showToast(`${name} salvo na sua lista!`);
});

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetDialog = document.getElementById(btn.dataset.closeModal);
    closeAccessibleDialog(targetDialog);
    announce('Janela fechada.');
  });
});

[addModal, cartDrawer].forEach((dialog) => {
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeAccessibleDialog(dialog);
    announce('Janela fechada.');
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      closeAccessibleDialog(dialog);
      announce('Janela fechada.');
    }
  });
});

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#menu-principal');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  announce(open ? 'Menu de navegação expandido.' : 'Menu de navegação recolhido.');
});
nav.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
});

function applyPrefs() {
  document.documentElement.style.setProperty('--base', `${prefs.fontSize}px`);
  document.body.classList.toggle('high-contrast', prefs.highContrast);
  document.body.classList.toggle('reduce-motion', prefs.reduceMotion);
  document.body.classList.toggle('more-spacing', prefs.moreSpacing);

  document.querySelector('#contrast-toggle').setAttribute('aria-pressed', String(prefs.highContrast));
  document.querySelector('#motion-toggle').setAttribute('aria-pressed', String(prefs.reduceMotion));
  document.querySelector('#spacing-toggle').setAttribute('aria-pressed', String(prefs.moreSpacing));
}

document.querySelector('#font-increase').addEventListener('click', () => {
  prefs.fontSize = Math.min(22, prefs.fontSize + 1);
  saveState();
  applyPrefs();
  announce(`Tamanho do texto aumentado para ${prefs.fontSize} pixels.`);
});

document.querySelector('#font-decrease').addEventListener('click', () => {
  prefs.fontSize = Math.max(14, prefs.fontSize - 1);
  saveState();
  applyPrefs();
  announce(`Tamanho do texto diminuído para ${prefs.fontSize} pixels.`);
});

document.querySelector('#contrast-toggle').addEventListener('click', () => {
  prefs.highContrast = !prefs.highContrast;
  saveState();
  applyPrefs();
  announce(prefs.highContrast ? 'Alto contraste ativado.' : 'Alto contraste desativado.');
});

document.querySelector('#motion-toggle').addEventListener('click', () => {
  prefs.reduceMotion = !prefs.reduceMotion;
  saveState();
  applyPrefs();
  announce(prefs.reduceMotion ? 'Redução de animações ativada.' : 'Redução de animações desativada.');
});

document.querySelector('#spacing-toggle').addEventListener('click', () => {
  prefs.moreSpacing = !prefs.moreSpacing;
  saveState();
  applyPrefs();
  announce(prefs.moreSpacing ? 'Espaçamento ampliado ativado.' : 'Espaçamento ampliado desativado.');
});

document.querySelector('#reset-access').addEventListener('click', () => {
  prefs = { fontSize: 16, highContrast: false, reduceMotion: false, moreSpacing: false };
  saveState();
  applyPrefs();
  announce('Preferências de acessibilidade restauradas.');
});

applyPrefs();
renderProducts();
renderCart();
