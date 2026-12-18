const strelka = document.getElementById('strelka');

window.addEventListener('scroll', function () {
    if (window.scrollY > 200) {
        strelka.style.display = 'block';
    } else {
        strelka.style.display = 'none';
    }
});

strelka.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/*Избраное*/
const soxran = JSON.parse(localStorage.getItem('kostym')) || [];

function smotr() {
  document.querySelectorAll('.kartinka').forEach(function (kartinki) {
    kartinki.hidden = !soxran.includes(kartinki.dataset.name);
  });
  document.querySelectorAll('.str2_cartochki_photo').forEach(function (card) {
    const name = card.querySelector('h3').textContent;
    card.querySelector('.str2_cartochki_like').textContent = soxran.includes(name) ? '♥' : '♡';
  });
}

document.addEventListener('click', function (e) {
  if (!e.target.matches('.str2_cartochki_like')) return;
  const name = e.target.closest('.str2_cartochki_photo').querySelector('h3').textContent;
  const i = soxran.indexOf(name);
  if (i < 0) soxran.push(name); else soxran.splice(i, 1);
  localStorage.setItem('kostym', JSON.stringify(soxran));
 smotr();
});
 smotr();



/*Корзина */
let korzina = JSON.parse(localStorage.getItem('korzina')) || [];

function sohranit() {
  localStorage.setItem('korzina', JSON.stringify(korzina));
  pokazat();
}

function pokazat() {
  let tekst = '';
  let summa = 0;
  for (let i = 0; i < korzina.length; i++) {
    const tovar = korzina[i];
    const kartinka = tovar.img || 'images/' + tovar.name + '.png';
    tekst += '<div class="kartinka">' +
      '<img src="' + kartinka + '" alt="">' +
      '<div class="kartinka_infa"><b>' + tovar.name + '</b><br>' + tovar.price.toLocaleString('ru-RU') + ' ₽ / 3 дня</div>' +
      '<button class="korzina_udalit" onclick="udalit(' + i + ')">✕</button>' +
      '</div>';
    summa += tovar.price;
  }
  if (tekst == '') tekst = '<p>Корзина пуста.</p>';
  document.getElementById('spisok').innerHTML = tekst;
  document.getElementById('itogo').textContent = summa.toLocaleString('ru-RU');
}

function udalit(i) {
  korzina.splice(i, 1);
  sohranit();
}

document.getElementById('ochistit').addEventListener('click', function () {
  korzina = [];
  sohranit();
});

document.querySelectorAll('.str2_cartochki_strelka').forEach(function (knopka) {
  knopka.addEventListener('click', function () {
    const name = knopka.closest('.str2_cartochki_photo').querySelector('h3').textContent;
    const img = knopka.closest('.str2_cartochki_photo').querySelector('img').getAttribute('src').replace(/^\//, '');
    korzina.push({ name: name, price: Number(knopka.dataset.price), img: img });
    sohranit();
    location.hash = 'korzina';
  });
});

pokazat();

 
document.querySelectorAll('nav button').forEach(function (knopka) {
  knopka.addEventListener('click', function () {
    
    document.querySelectorAll('nav button').forEach(function (b) {
      b.classList.remove('aktivna');
    });
    knopka.classList.add('aktivna');

    const vybrano = knopka.textContent;
    document.querySelectorAll('.str2_cartochki_photo').forEach(function (card) {
      card.hidden = vybrano != 'Все костюмы' && card.dataset.category != vybrano;
    });
  });
});