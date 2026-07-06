let notes = [
  { content: 'HTML is easy', date: '2024-01-01' },
  { content: 'Browser can execute only JavaScript', date: '2024-01-02' },
  { content: 'GET and POST are the most important methods of HTTP protocol', date: '2024-01-03' }
];

const notesList = document.getElementById('notesList');
const noteCount = document.getElementById('noteCount');
const noteForm = document.getElementById('noteForm');
const noteInput = document.getElementById('noteInput');

function renderNotes() {
  notesList.innerHTML = '';
  notes.forEach(note => {
    const li = document.createElement('li');
    li.textContent = note.content;
    notesList.appendChild(li);
  });
  noteCount.textContent = `number of notes created ${notes.length}`;
}

noteForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const content = noteInput.value.trim();
  if (content) {
    notes.push({ content, date: new Date().toISOString() });
    noteInput.value = '';
    renderNotes();
  }
});

// SPA version
const spaForm = document.getElementById('spaForm');
const spaInput = document.getElementById('spaNoteInput');

spaForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const content = spaInput.value.trim();
  if (content) {
    const note = { content, date: new Date().toISOString() };
    notes.push(note);
    spaInput.value = '';
    renderNotes();
    console.log('SPA note created:', note);
  }
});

renderNotes();
