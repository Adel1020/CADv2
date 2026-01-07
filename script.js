document.addEventListener("DOMContentLoaded", () => {

  let currentUser = "";

  const users = JSON.parse(localStorage.getItem("users")) || {
    admin: { password: "admin123", role: "admin" }
  };

  const characters = JSON.parse(localStorage.getItem("characters")) || [];
  const alarms = JSON.parse(localStorage.getItem("alarms")) || [];

  function saveAll() {
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("characters", JSON.stringify(characters));
    localStorage.setItem("alarms", JSON.stringify(alarms));
  }

  function el(id) {
    return document.getElementById(id);
  }

  function hideAll() {
    document.querySelectorAll(".card").forEach(c =>
      c.classList.add("hidden")
    );
  }

  window.showLogin = function () {
    hideAll();
    el("login").classList.remove("hidden");
  };

  window.login = function () {
    const u = el("loginUser").value;
    const p = el("loginPass").value;

    if (!users[u] || users[u].password !== p) {
      alert("Fel inloggning");
      return;
    }

    currentUser = u;
    hideAll();

    const role = users[u].role;
    if (role === "admin") el("admin").classList.remove("hidden");
    if (role === "polis") el("polis").classList.remove("hidden");
    if (role === "medborgare") el("medborgare").classList.remove("hidden");
  };

  window.createUser = function () {
    users[el("newUser").value] = {
      password: el("newPass").value,
      role: el("newRole").value
    };
    saveAll();
    alert("Konto skapat");
  };

  window.createCharacter = function () {
    characters.push({
      owner: currentUser,
      fname: el("fname").value,
      lname: el("lname").value,
      height: el("height").value,
      pnr: el("pnr").value,
      license: el("license").value
    });
    saveAll();
    hideAll();
    el("medborgareHome").classList.remove("hidden");
  };

  window.showAlarmForm = function () {
    hideAll();
    el("alarmForm").classList.remove("hidden");
  };

  window.createAlarm = function () {
    alarms.push({
      from: currentUser,
      what: el("alarmWhat").value,
      where: el("alarmWhere").value,
      extra: el("alarmExtra").value,
      time: new Date().toLocaleString()
    });
    saveAll();
    alert("Larm skickat");
  };

  window.showSearch = function () {
    hideAll();
    el("searchPerson").classList.remove("hidden");
  };

  window.searchCharacter = function () {
    const name = el("searchName").value.toLowerCase();
    const found = characters.find(c =>
      (c.fname + " " + c.lname).toLowerCase() === name
    );

    el("searchResult").textContent = found
      ? `Namn: ${found.fname} ${found.lname}
Personnummer: ${found.pnr}
Längd: ${found.height} cm
Körkort: ${found.license}`
      : "Ingen person hittades";
  };

  window.showAlarms = function () {
    hideAll();
    el("polisAlarms").classList.remove("hidden");
    el("alarmList").innerHTML = "";

    alarms.forEach(a => {
      el("alarmList").innerHTML += `
        <div class="alarm">
          <strong>${a.what}</strong><br>
          Plats: ${a.where}<br>
          Larmat av: ${a.from}<br>
          Tid: ${a.time}<br>
          Info: ${a.extra}
        </div>
      `;
    });
  };

});
