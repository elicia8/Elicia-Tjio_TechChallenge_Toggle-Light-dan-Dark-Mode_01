function toggle() {
  let toggleBtn = document.getElementById("toggleBtn");
  let h1 = document.getElementById("h1");
  let p = document.getElementById("p");
  if (toggleBtn.textContent.includes("Dark")) {
    toggleBtn.textContent = "Toggle Light";
    toggleBtn.style.backgroundColor = "white";
    toggleBtn.style.color = "black";
    document.body.style.backgroundColor = "black";
    h1.style.color = "white";
    p.style.color = "white";
  } else {
    toggleBtn.textContent = "Toggle Dark";
    toggleBtn.style.backgroundColor = "black";
    toggleBtn.style.color = "white";
    document.body.style.backgroundColor = "white";
    h1.style.color = "black";
    p.style.color = "black";
  }
}
