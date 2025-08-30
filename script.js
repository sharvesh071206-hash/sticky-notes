const board = document.getElementById("board");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", () => {
  createNote();
});

function createNote(text = "") {
  const note = document.createElement("div");
  note.className = "note";

  const textarea = document.createElement("textarea");
  textarea.value = text;

  const del = document.createElement("button");
  del.className = "deleteBtn";
  del.innerText = "×";

  del.onclick = () => board.removeChild(note);

  note.appendChild(textarea);
  note.appendChild(del);
  board.appendChild(note);

  // Enable dragging
  dragElement(note);
}

function dragElement(el) {
  let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  el.onmousedown = dragMouseDown;

  function dragMouseDown(e) {
    if (e.target.tagName.toLowerCase() === "textarea") return; // prevent dragging while typing
    e.preventDefault();
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e.preventDefault();
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    el.style.position = "absolute";
    el.style.top = (el.offsetTop - pos2) + "px";
    el.style.left = (el.offsetLeft - pos1) + "px";
  }

  function closeDragElement() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}