document.getElementById('noteForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const noteText = document.getElementById('noteText').value;
    if (noteText.trim() === '') return;

    saveNote(noteText);
    document.getElementById('noteText').value = '';
    displayNotes();
});

function saveNote(note) {
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.push({ text: note, date: new Date().toLocaleString() });
    localStorage.setItem('notes', JSON.stringify(notes));
}

function displayNotes() {
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    const notesList = document.getElementById('notesList');
    notesList.innerHTML = notes
        .map(
            (note) => `<div class="note"><strong>${note.date}</strong><p>${note.text}</p></div>`
        )
        .join('');
}

// Display notes on page load
document.addEventListener('DOMContentLoaded', displayNotes);
