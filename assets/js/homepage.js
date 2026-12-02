const menu = document.getElementById('menu');
const burger = document.getElementById('burger');
const trigger = document.getElementById('btn-teclados');
const dropdown = document.getElementById('dd-teclados');
const form = document.getElementById('newsletter-form');
const msg = document.getElementById('form-msg');

// dropdown dos teclados

function setDropdown(open){
    trigger.setAttribute('aria-expanded', open);
    dropdown.classList.toggle('open', open);
}

trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    setDropdown(trigger.getAttribute('aria-expanded') !== 'true');
});

const item = trigger.parentElement;
const hoverable = window.matchMedia ('(hover: hover) and (min-widht: 901px)');
item.addEventListener('mouseenter', () => hoverable.matches && setDropdown(true));
item.addEventListener('mouseleave', () => hoverable.matches && setDropdown(false));

document.addEventListener('click', () => setDropdown(false));
document.addEventListener('keydown', (e) => {if (e.key === 'Escape') setDropdown(false); });

burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
});
//  atualização do carrinho
window.setCartCount = (n) => {
  const badge = document.getElementById('cart-count');
  badge.textContent = n;
  badge.hidden = n === 0;
};

// aumento dos numeros dos carrinhos
document.querySelectorAll('.add').forEach((btn) => {
    btn.addEventListener('click', () => {
        const badge = document.getElementById('cart-count');
        window.setCartCount(Number(badge.textContent) + 1);
    });
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.elements.email.value.trim();

//   envio do email
  msg.textContent = `Obrigado! Enviaremos as novidades para ${email}.`;
  form.reset();
});