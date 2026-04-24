const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");
const darkModeBtn = document.getElementById("darkModeBtn");

if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}

let notes = JSON.parse(localStorage.getItem("notes") || "[]");
render();

// ------------ RENDER NOTES WITHOUT REFRESHING DURING EDIT ------------
function render() {
    notesContainer.innerHTML = "";

    notes.forEach((data, index) => {
        let wrap = document.createElement("div");
        wrap.className = "note-wrapper";
        wrap.draggable = true;
        wrap.dataset.index = index;

        let note = document.createElement("textarea");
        note.className = "note";
        note.style.background = data.color;
        note.value = data.text;

        let pinBtn = document.createElement("button");
        pinBtn.className = "pin";
        pinBtn.innerHTML = data.pinned ? "📌" : "📍";

        pinBtn.onclick = () => {
            data.pinned = !data.pinned;
            save();
            render();
        };

        let delBtn = document.createElement("button");
        delBtn.className = "delete";
        delBtn.innerHTML = "✖";

        delBtn.onclick = () => {
            notes.splice(index, 1);
            save();
            render();
        };

        // NO UI REFRESH WHILE TYPING
        note.addEventListener("input", () => {
            notes[index].text = note.value;
            save(); // only save, don't re-render
        });

        // Change note color
        note.addEventListener("dblclick", () => {
            let color = prompt("Enter color (#hex or name):", data.color);
            if (color) {
                notes[index].color = color;
                note.style.background = color;
                save();
            }
        });

        // Drag events
        wrap.addEventListener("dragstart", () => {
            wrap.classList.add("dragging");
        });

        wrap.addEventListener("dragend", () => {
            wrap.classList.remove("dragging");
            reorder();
        });

        wrap.appendChild(note);
        wrap.appendChild(pinBtn);
        wrap.appendChild(delBtn);

        notesContainer.appendChild(wrap);
    });
}

// Save notes
function save() {
    notes.sort((a, b) => b.pinned - a.pinned);
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Drag reorder
function reorder() {
    let newList = [];
    document.querySelectorAll(".note-wrapper").forEach(w => {
        let i = parseInt(w.dataset.index);
        newList.push(notes[i]);
    });
    notes = newList;
    save();
    render();
}

// Add new note
addBtn.onclick = () => {
    notes.push({ text: "", color: "#fff78a", pinned: false });
    save();
    render();
};

// Dark mode
darkModeBtn.onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("darkMode", document.body.classList.contains("dark") ? "on" : "off");
};
