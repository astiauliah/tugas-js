const header = document.getElementById("header");
const main = document.getElementById("main");
const section = document.getElementById("section");
const article = document.getElementById("article");
const footer = document.getElementById("footer");
const tombol = document.getElementById("ubahStyle");

function ubahStyle() {
  header.style.backgroundColor = "lightblue";
  header.style.color = "black";
  header.style.textAlign = "center";
  header.style.padding = "10px";

  main.style.backgroundColor = "lightyellow";
  main.style.padding = "10px";
  main.style.margin = "5px";

  section.style.backgroundColor = "lightgreen";
  section.style.padding = "10px";
  section.style.margin = "5px";

  article.style.backgroundColor = "lightpink";
  article.style.padding = "10px";
  article.style.margin = "5px";

  footer.style.backgroundColor = "gray";
  footer.style.color = "white";
  footer.style.textAlign = "center";
  footer.style.padding = "10px";
}

tombol.addEventListener("click", ubahStyle);
