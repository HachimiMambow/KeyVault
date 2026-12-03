const $ = (id) => document.getElementById(id);
let quantity = 1;
const cart = [];

// Galeria, cores e switches.
function selectButton(selector, action) {
    document.querySelectorAll(selector).forEach((button) => {
        button.addEventListener('click', () => {
            document.querySelectorAll(selector).forEach((item) => item.classList.remove('selected'));
            button.classList.add('selected');
            action(button);
        });
    });
}
selectButton('.thumbs button', (button) => {
    $('mainImage').src = `imagens/${button.dataset.image}.webp`;
    $('mainImage').alt = button.querySelector('img').alt;
});
selectButton('.colors button', (button) => {
    $('colorName').textContent = button.dataset.color;
});
selectButton('.switches button', (button) => {
    $('switchName').textContent = button.textContent.toUpperCase();
});

// Controle da quantidade.
$('minus').onclick = () => {
    quantity = Math.max(1, quantity - 1);
    $('quantity').textContent = quantity;
};
$('plus').onclick = () => {
    quantity = Math.min(99, quantity + 1);
    $('quantity').textContent = quantity;
};

// Carrinho demonstrativo, sem pagamento real.
function addProduct() {
    cart.push({ quantity, color: $('colorName').textContent, switches: $('switchName').textContent });
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    $('count').textContent = count;
    $('items').replaceChildren();
    cart.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = `${item.quantity} × Keychron Q1 Pro — ${item.color}, ${item.switches}`;
        $('items').appendChild(li);
    });
    $('total').textContent = `Total: ${(count * 341.58).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`;
    $('cart').showModal();
}
$('add').onclick = addProduct;
$('buy').onclick = addProduct;
$('cartToggle').onclick = () => $('cart').showModal();
$('close').onclick = () => $('cart').close();

// Simulação de frete, sem consulta a transportadoras.
$('shipping').addEventListener('submit', (event) => {
    event.preventDefault();
    $('shippingResult').textContent = 'Simulação: frete grátis (2 a 4 dias úteis).';
});
