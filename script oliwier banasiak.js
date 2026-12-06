const gry = [
  ["Minecraft", "Buduj i odkrywaj świat złożony z bloków.", "⛏️"],
  ["The Sims 4", "Twórz Simów i opowiadaj ich historie.", "🏠"],
  ["Rocket League", "Graj w piłkę nożną samochodami.", "🚗"],
["Fortnite", "Walcz z innymi graczami i staraj się przetrwać.", "🎯"]
];

const ciekawostki = [
  "Minecraft został wydany w pełnej wersji w 2011 roku.",
  "Muzyka w grach pomaga budować nastrój.",
  "Wiele gier pozwala graczom tworzyć własne światy."
];

const listaGier = document.getElementById("listaGier");

gry.forEach(function (gra) {
  const karta = document.createElement("article");
  karta.className = "karta";

  const ikona = document.createElement("div");
  ikona.className = "ikona";
  ikona.textContent = gra[2];

  const tytul = document.createElement("h3");
  tytul.textContent = gra[0];

  const opis = document.createElement("p");
  opis.textContent = gra[1];

  karta.append(ikona, tytul, opis);
  listaGier.appendChild(karta);
});

const losowyNumer = Math.floor(Math.random() * ciekawostki.length);

document.getElementById("tekstCiekawostki").textContent =
  ciekawostki[losowyNumer];

document.getElementById("przelaczMotyw").addEventListener("click", function () {
  document.body.classList.toggle("ciemny-motyw");
});

document
  .getElementById("formularzLogowania")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const login = document.getElementById("login").value.trim();
    const komunikat = document.getElementById("komunikat");

    if (login === "") {
      komunikat.textContent = "Wpisz login, żeby się zalogować.";
    } else {
      komunikat.textContent = "Witaj " + login + "!";
    }
  });