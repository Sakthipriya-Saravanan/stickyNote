const btn = document.getElementById("toggleBtn");

btn.onclick = () => {
    document.body.classList.toggle("dark");

    // Save mode in localStorage
    const mode = document.body.classList.contains("dark") ? "on" : "off";
    localStorage.setItem("darkMode", mode);
};

if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}
