const API = '/courses';

const form       = document.getElementById('course-form');
const formTitle  = document.getElementById('form-title');
const submitBtn  = document.getElementById('submit-btn');
const cancelBtn  = document.getElementById('cancel-btn');
const courseIdEl = document.getElementById('courseId');
const titleEl    = document.getElementById('title');
const durationEl = document.getElementById('duration');
const feeEl      = document.getElementById('fee');
const tbody      = document.getElementById('course-body');
const countEl    = document.getElementById('course-count');
const searchInput= document.getElementById('search-input');

// ── Toast ────────────────────────────────────────────────
let toastTimer;
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.className = 'toast hidden', 3000);
}

// ── Render table ─────────────────────────────────────────
function renderTable(courses) {
  tbody.innerHTML = '';
  countEl.textContent = courses.length;

  if (!courses.length) {
    tbody.innerHTML = '<tr id="empty-row"><td colspan="5" class="empty">No courses found.</td></tr>';
    return;
  }

  courses.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.courseId}</td>
      <td>${c.title}</td>
      <td>${c.duration}</td>
      <td>₹${c.fee.toLocaleString('en-IN')}</td>
      <td class="actions">
        <button class="btn btn-edit"   onclick="editCourse(${c.courseId})">Edit</button>
        <button class="btn btn-danger" onclick="deleteCourse(${c.courseId})">Delete</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

// ── Load all courses ──────────────────────────────────────
async function loadCourses() {
  const res = await fetch(API);
  const data = await res.json();
  renderTable(data);
}

// ── Create / Update ───────────────────────────────────────
form.addEventListener('submit', async e => {
  e.preventDefault();
  const id = courseIdEl.value;
  const payload = {
    title:    titleEl.value.trim(),
    duration: parseInt(durationEl.value),
    fee:      parseFloat(feeEl.value)
  };

  const isEdit = !!id;
  const url    = isEdit ? `${API}/${id}` : API;
  const method = isEdit ? 'PUT' : 'POST';

  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (res.ok) {
    showToast(isEdit ? 'Course updated!' : 'Course added!', 'success');
    resetForm();
    loadCourses();
  } else {
    const msg = await res.text();
    showToast(msg || 'Something went wrong', 'error');
  }
});

// ── Edit ──────────────────────────────────────────────────
async function editCourse(id) {
  const res = await fetch(`${API}/${id}`);
  if (!res.ok) { showToast('Course not found', 'error'); return; }
  const c = await res.json();

  courseIdEl.value  = c.courseId;
  titleEl.value     = c.title;
  durationEl.value  = c.duration;
  feeEl.value       = c.fee;

  formTitle.textContent  = 'Edit Course';
  submitBtn.textContent  = 'Update Course';
  cancelBtn.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Delete ────────────────────────────────────────────────
async function deleteCourse(id) {
  if (!confirm('Delete this course?')) return;
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
  const msg = await res.text();
  showToast(msg, res.ok ? 'success' : 'error');
  if (res.ok) loadCourses();
}

// ── Search ────────────────────────────────────────────────
document.getElementById('search-btn').addEventListener('click', async () => {
  const q = searchInput.value.trim();
  if (!q) { loadCourses(); return; }

  const res = await fetch(`${API}/search/${encodeURIComponent(q)}`);
  if (res.ok) {
    const data = await res.json();
    renderTable(data);
  } else {
    const msg = await res.text();
    renderTable([]);
    showToast(msg, 'error');
  }
});

document.getElementById('clear-btn').addEventListener('click', () => {
  searchInput.value = '';
  loadCourses();
});

// ── Cancel edit ───────────────────────────────────────────
cancelBtn.addEventListener('click', resetForm);

function resetForm() {
  form.reset();
  courseIdEl.value       = '';
  formTitle.textContent  = 'Add New Course';
  submitBtn.textContent  = 'Add Course';
  cancelBtn.classList.add('hidden');
}

// ── Init ──────────────────────────────────────────────────
loadCourses();
