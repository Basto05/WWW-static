const formularz = document.getElementById("formularz");
const potwierdzenie = new bootstrap.Modal(document.getElementById("potwierdzenie"));
const od = document.getElementById("od");
const doDaty = document.getElementById("do");
const auto = document.getElementById("auto");

// wybrane auto z adresu (kontakt.html?auto=audi-r8)
const wybrane = new URLSearchParams(location.search).get("auto");
if (wybrane && auto.querySelector(`option[value="${wybrane}"]`)) {
  auto.value = wybrane;
}

// daty: odbiór od dziś, zwrot nie wcześniej niż odbiór
const dzis = new Date().toISOString().split("T")[0];
od.min = dzis;
doDaty.min = dzis;
od.addEventListener("change", () => {
  doDaty.min = od.value || dzis;
});

formularz.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!formularz.checkValidity()) {
    formularz.classList.add("was-validated");
    return;
  }
  potwierdzenie.show();
  formularz.reset();
  formularz.classList.remove("was-validated");
});
