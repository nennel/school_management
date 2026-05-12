// ===== DATA STORE =====
const DB = {
  get(key) { try { return JSON.parse(localStorage.getItem('edu_' + key)) || []; } catch { return []; } },
  set(key, data) { localStorage.setItem('edu_' + key, JSON.stringify(data)); }
};

// Initialize with sample data if empty
function initSampleData() {
  if (DB.get('classes').length === 0) {
    DB.set('classes', [
      { id: '1', name: 'Class 9A', teacher: '', room: '101', studentCount: 0 },
      { id: '2', name: 'Class 9B', teacher: '', room: '102', studentCount: 0 },
      { id: '3', name: 'Class 10A', teacher: '', room: '201', studentCount: 0 },
      { id: '4', name: 'Class 10B', teacher: '', room: '202', studentCount: 0 },
      { id: '5', name: 'Class 11A', teacher: '', room: '301', studentCount: 0 },
      { id: '6', name: 'Class 11B', teacher: '', room: '302', studentCount: 0 },
    ]);
  }
  if (DB.get('teachers').length === 0) {
    DB.set('teachers', [
      { id: '1', firstName: 'Sarah', lastName: 'Johnson', email: 'sarah.j@school.com', subject: 'Mathematics', phone: '555-0101', qualification: 'M.Sc Mathematics' },
      { id: '2', firstName: 'Michael', lastName: 'Chen', email: 'michael.c@school.com', subject: 'Science', phone: '555-0102', qualification: 'M.Sc Physics' },
      { id: '3', firstName: 'Emily', lastName: 'Davis', email: 'emily.d@school.com', subject: 'English', phone: '555-0103', qualification: 'M.A English Literature' },
      { id: '4', firstName: 'Robert', lastName: 'Wilson', email: 'robert.w@school.com', subject: 'History', phone: '555-0104', qualification: 'M.A History' },
      { id: '5', firstName: 'Lisa', lastName: 'Anderson', email: 'lisa.a@school.com', subject: 'Computer Science', phone: '555-0105', qualification: 'M.Tech CS' },
    ]);
  }
  if (DB.get('students').length === 0) {
    DB.set('students', [
      { id: '1', firstName: 'James', lastName: 'Smith', email: 'james.s@student.com', class: 'Class 10A', roll: '1001', gender: 'Male', phone: '555-1001', address: '123 Oak St', status: 'Active' },
      { id: '2', firstName: 'Emma', lastName: 'Brown', email: 'emma.b@student.com', class: 'Class 10A', roll: '1002', gender: 'Female', phone: '555-1002', address: '456 Elm St', status: 'Active' },
      { id: '3', firstName: 'Liam', lastName: 'Taylor', email: 'liam.t@student.com', class: 'Class 9A', roll: '9001', gender: 'Male', phone: '555-1003', address: '789 Pine St', status: 'Active' },
      { id: '4', firstName: 'Olivia', lastName: 'Martinez', email: 'olivia.m@student.com', class: 'Class 9B', roll: '9002', gender: 'Female', phone: '555-1004', address: '321 Maple St', status: 'Active' },
      { id: '5', firstName: 'Noah', lastName: 'Garcia', email: 'noah.g@student.com', class: 'Class 11A', roll: '1101', gender: 'Male', phone: '555-1005', address: '654 Cedar St', status: 'Active' },
      { id: '6', firstName: 'Ava', lastName: 'Wilson', email: 'ava.w@student.com', class: 'Class 10B', roll: '1003', gender: 'Female', phone: '555-1006', address: '987 Birch St', status: 'Inactive' },
    ]);
  }
  if (DB.get('fees').length === 0) {
    DB.set('fees', [
      { id: '1', studentId: '1', studentName: 'James Smith', class: 'Class 10A', amount: 500, date: '2024-01-15', status: 'Paid', description: 'Tuition Fee' },
      { id: '2', studentId: '2', studentName: 'Emma Brown', class: 'Class 10A', amount: 500, date: '2024-01-16', status: 'Paid', description: 'Tuition Fee' },
      { id: '3', studentId: '3', studentName: 'Liam Taylor', class: 'Class 9A', amount: 500, date: '2024-01-17', status: 'Pending', description: 'Tuition Fee' },
      { id: '4', studentId: '5', studentName: 'Noah Garcia', class: 'Class 11A', amount: 250, date: '2024-01-18', status: 'Paid', description: 'Lab Fee' },
    ]);
  }
}

// ===== MODALS =====
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
  populateSelects();
}
function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  const form = document.getElementById(id.replace('Modal', 'Form'));
  if (form) form.reset();
  const idField = document.getElementById(id.replace('Modal', 'Id'));
  if (idField) idField.value = '';
  // Reset modal titles
  const titleEl = document.getElementById(id.replace('Modal', 'ModalTitle'));
  if (titleEl) {
    const defaults = { studentModalTitle: 'Add New Student', teacherModalTitle: 'Add New Teacher' };
    titleEl.textContent = defaults[id] || titleEl.textContent;
  }
}

// ===== TOAST =====
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMessage');
  if (!toast || !toastMsg) return;
  toastMsg.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

// ===== POPULATE SELECTS =====
function populateSelects() {
  const classes = DB.get('classes');
  const teachers = DB.get('teachers');
  const students = DB.get('students');

  ['studentClass', 'attendanceClass', 'gradeClass'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const val = el.value;
    el.innerHTML = '<option value="">Select Class</option>' +
      classes.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
    if (val) el.value = val;
  });

  const classTeacherEl = document.getElementById('classTeacher');
  if (classTeacherEl) {
    const val = classTeacherEl.value;
    classTeacherEl.innerHTML = '<option value="">Select Teacher</option>' +
      teachers.map(t => `<option value="${t.id}">${t.firstName} ${t.lastName}</option>`).join('');
    if (val) classTeacherEl.value = val;
  }

  const feeStudentEl = document.getElementById('feeStudent');
  if (feeStudentEl) {
    const val = feeStudentEl.value;
    feeStudentEl.innerHTML = '<option value="">Select Student</option>' +
      students.map(s => `<option value="${s.id}">${s.firstName} ${s.lastName} (${s.class})</option>`).join('');
    if (val) feeStudentEl.value = val;
  }
}

// ===== DASHBOARD =====
function renderDashboard() {
  const students = DB.get('students');
  const teachers = DB.get('teachers');
  const classes = DB.get('classes');
  const fees = DB.get('fees');

  const statStudents = document.getElementById('statStudents');
  const statTeachers = document.getElementById('statTeachers');
  const statClasses = document.getElementById('statClasses');
  const statFees = document.getElementById('statFees');

  if (statStudents) statStudents.textContent = students.length;
  if (statTeachers) statTeachers.textContent = teachers.length;
  if (statClasses) statClasses.textContent = classes.length;

  if (statFees) {
    const totalFees = fees.filter(f => f.status === 'Paid').reduce((sum, f) => sum + parseFloat(f.amount), 0);
    statFees.textContent = '$' + totalFees.toLocaleString();
  }

  const tbody = document.getElementById('dashboardStudents');
  if (!tbody) return;

  const recent = students.slice(-5).reverse();
  tbody.innerHTML = recent.map(s => `
    <tr class="table-row">
      <td class="px-5 py-3">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-semibold text-xs">${s.firstName[0]}${s.lastName[0]}</div>
          <span class="text-sm font-medium text-gray-700">${s.firstName} ${s.lastName}</span>
        </div>
      </td>
      <td class="px-5 py-3 text-sm text-gray-500">${s.class}</td>
      <td class="px-5 py-3 text-sm text-gray-500">${s.roll}</td>
      <td class="px-5 py-3">
        <span class="px-2 py-1 text-xs font-medium rounded-full ${s.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}">${s.status}</span>
      </td>
    </tr>
  `).join('');

  if (recent.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="px-5 py-8 text-center text-gray-400 text-sm">No students yet</td></tr>';
  }
}

// ===== STUDENTS =====
function renderStudents() {
  const students = DB.get('students');
  const searchEl = document.getElementById('studentSearch');
  const search = searchEl ? searchEl.value.toLowerCase() : '';
  const filtered = students.filter(s =>
    `${s.firstName} ${s.lastName} ${s.email} ${s.class} ${s.roll}`.toLowerCase().includes(search)
  );

  const tbody = document.getElementById('studentsTableBody');
  const empty = document.getElementById('studentsEmpty');
  if (!tbody) return;

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  tbody.innerHTML = filtered.map(s => `
    <tr class="table-row">
      <td class="px-5 py-3">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-semibold text-xs">${s.firstName[0]}${s.lastName[0]}</div>
          <div>
            <p class="text-sm font-medium text-gray-700">${s.firstName} ${s.lastName}</p>
          </div>
        </div>
      </td>
      <td class="px-5 py-3 text-sm text-gray-500">${s.email}</td>
      <td class="px-5 py-3 text-sm text-gray-500">${s.class}</td>
      <td class="px-5 py-3 text-sm text-gray-500">${s.roll}</td>
      <td class="px-5 py-3 text-sm text-gray-500">${s.gender}</td>
      <td class="px-5 py-3">
        <span class="px-2.5 py-1 text-xs font-medium rounded-full ${s.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}">${s.status || 'Active'}</span>
      </td>
      <td class="px-5 py-3">
        <div class="flex items-center gap-1">
          <button onclick="editStudent('${s.id}')" class="p-1.5 hover:bg-blue-50 rounded-lg text-blue-600" title="Edit"><i data-lucide="pencil" class="w-4 h-4"></i></button>
          <button onclick="deleteStudent('${s.id}')" class="p-1.5 hover:bg-red-50 rounded-lg text-red-500" title="Delete"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
  lucide.createIcons();
}

function saveStudent(e) {
  e.preventDefault();
  const students = DB.get('students');
  const id = document.getElementById('studentId').value;
  const student = {
    id: id || Date.now().toString(),
    firstName: document.getElementById('studentFirstName').value.trim(),
    lastName: document.getElementById('studentLastName').value.trim(),
    email: document.getElementById('studentEmail').value.trim(),
    class: document.getElementById('studentClass').value,
    roll: document.getElementById('studentRoll').value.trim(),
    gender: document.getElementById('studentGender').value,
    phone: document.getElementById('studentPhone').value.trim(),
    address: document.getElementById('studentAddress').value.trim(),
    status: 'Active'
  };

  if (id) {
    const idx = students.findIndex(s => s.id === id);
    if (idx > -1) { student.status = students[idx].status; students[idx] = student; }
  } else {
    students.push(student);
  }

  DB.set('students', students);
  closeModal('studentModal');
  renderStudents();
  showToast(id ? 'Student updated successfully!' : 'Student added successfully!');
}

function editStudent(id) {
  const student = DB.get('students').find(s => s.id === id);
  if (!student) return;
  document.getElementById('studentModalTitle').textContent = 'Edit Student';
  document.getElementById('studentId').value = student.id;
  document.getElementById('studentFirstName').value = student.firstName;
  document.getElementById('studentLastName').value = student.lastName;
  document.getElementById('studentEmail').value = student.email;
  document.getElementById('studentClass').value = student.class;
  document.getElementById('studentRoll').value = student.roll;
  document.getElementById('studentGender').value = student.gender;
  document.getElementById('studentPhone').value = student.phone;
  document.getElementById('studentAddress').value = student.address;
  openModal('studentModal');
}

function deleteStudent(id) {
  if (!confirm('Are you sure you want to delete this student?')) return;
  const students = DB.get('students').filter(s => s.id !== id);
  DB.set('students', students);
  renderStudents();
  showToast('Student deleted successfully!');
}

// ===== TEACHERS =====
function renderTeachers() {
  const teachers = DB.get('teachers');
  const searchEl = document.getElementById('teacherSearch');
  const search = searchEl ? searchEl.value.toLowerCase() : '';
  const filtered = teachers.filter(t =>
    `${t.firstName} ${t.lastName} ${t.email} ${t.subject}`.toLowerCase().includes(search)
  );

  const grid = document.getElementById('teachersGrid');
  const empty = document.getElementById('teachersEmpty');
  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  const colors = ['bg-blue-100 text-blue-700', 'bg-emerald-100 text-emerald-700', 'bg-violet-100 text-violet-700', 'bg-amber-100 text-amber-700', 'bg-rose-100 text-rose-700'];

  grid.innerHTML = filtered.map((t, i) => `
    <div class="card-hover bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div class="flex items-start justify-between mb-4">
        <div class="w-12 h-12 ${colors[i % colors.length]} rounded-xl flex items-center justify-center font-bold text-lg">${t.firstName[0]}${t.lastName[0]}</div>
        <div class="flex gap-1">
          <button onclick="editTeacher('${t.id}')" class="p-1.5 hover:bg-blue-50 rounded-lg text-blue-600"><i data-lucide="pencil" class="w-4 h-4"></i></button>
          <button onclick="deleteTeacher('${t.id}')" class="p-1.5 hover:bg-red-50 rounded-lg text-red-500"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
        </div>
      </div>
      <h4 class="font-semibold text-gray-800">${t.firstName} ${t.lastName}</h4>
      <p class="text-sm text-primary-600 font-medium mt-1">${t.subject}</p>
      <div class="mt-3 pt-3 border-t border-gray-100 space-y-1">
        <p class="text-xs text-gray-500 flex items-center gap-2"><i data-lucide="mail" class="w-3 h-3"></i>${t.email}</p>
        ${t.phone ? `<p class="text-xs text-gray-500 flex items-center gap-2"><i data-lucide="phone" class="w-3 h-3"></i>${t.phone}</p>` : ''}
        ${t.qualification ? `<p class="text-xs text-gray-500 flex items-center gap-2"><i data-lucide="award" class="w-3 h-3"></i>${t.qualification}</p>` : ''}
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

function saveTeacher(e) {
  e.preventDefault();
  const teachers = DB.get('teachers');
  const id = document.getElementById('teacherId').value;
  const teacher = {
    id: id || Date.now().toString(),
    firstName: document.getElementById('teacherFirstName').value.trim(),
    lastName: document.getElementById('teacherLastName').value.trim(),
    email: document.getElementById('teacherEmail').value.trim(),
    subject: document.getElementById('teacherSubject').value.trim(),
    phone: document.getElementById('teacherPhone').value.trim(),
    qualification: document.getElementById('teacherQualification').value.trim(),
  };

  if (id) {
    const idx = teachers.findIndex(t => t.id === id);
    if (idx > -1) teachers[idx] = teacher;
  } else {
    teachers.push(teacher);
  }

  DB.set('teachers', teachers);
  closeModal('teacherModal');
  renderTeachers();
  showToast(id ? 'Teacher updated successfully!' : 'Teacher added successfully!');
}

function editTeacher(id) {
  const teacher = DB.get('teachers').find(t => t.id === id);
  if (!teacher) return;
  document.getElementById('teacherModalTitle').textContent = 'Edit Teacher';
  document.getElementById('teacherId').value = teacher.id;
  document.getElementById('teacherFirstName').value = teacher.firstName;
  document.getElementById('teacherLastName').value = teacher.lastName;
  document.getElementById('teacherEmail').value = teacher.email;
  document.getElementById('teacherSubject').value = teacher.subject;
  document.getElementById('teacherPhone').value = teacher.phone;
  document.getElementById('teacherQualification').value = teacher.qualification;
  openModal('teacherModal');
}

function deleteTeacher(id) {
  if (!confirm('Are you sure you want to delete this teacher?')) return;
  const teachers = DB.get('teachers').filter(t => t.id !== id);
  DB.set('teachers', teachers);
  renderTeachers();
  showToast('Teacher deleted successfully!');
}

// ===== CLASSES =====
function renderClasses() {
  const classes = DB.get('classes');
  const teachers = DB.get('teachers');
  const students = DB.get('students');
  const grid = document.getElementById('classesGrid');
  const empty = document.getElementById('classesEmpty');
  if (!grid) return;

  if (classes.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  const bgColors = ['from-blue-500 to-blue-600', 'from-emerald-500 to-emerald-600', 'from-violet-500 to-violet-600', 'from-amber-500 to-orange-500', 'from-rose-500 to-rose-600', 'from-cyan-500 to-cyan-600'];

  grid.innerHTML = classes.map((c, i) => {
    const teacher = teachers.find(t => t.id === c.teacher);
    const studentCount = students.filter(s => s.class === c.name).length;
    return `
      <div class="card-hover bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="bg-gradient-to-r ${bgColors[i % bgColors.length]} p-5 text-white">
          <div class="flex items-center justify-between">
            <h4 class="text-lg font-bold">${c.name}</h4>
            <div class="flex gap-1">
              <button onclick="editClass('${c.id}')" class="p-1.5 bg-white/20 rounded-lg hover:bg-white/30"><i data-lucide="pencil" class="w-4 h-4"></i></button>
              <button onclick="deleteClass('${c.id}')" class="p-1.5 bg-white/20 rounded-lg hover:bg-white/30"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          </div>
          <p class="text-sm opacity-80 mt-1">Room ${c.room || 'N/A'}</p>
        </div>
        <div class="p-5">
          <div class="flex items-center justify-between mb-3">
            <span class="text-sm text-gray-500">Students</span>
            <span class="text-sm font-bold text-gray-800">${studentCount}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-500">Teacher</span>
            <span class="text-sm font-medium text-gray-700">${teacher ? teacher.firstName + ' ' + teacher.lastName : 'Not Assigned'}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function saveClass(e) {
  e.preventDefault();
  const classes = DB.get('classes');
  const id = document.getElementById('classId').value;
  const cls = {
    id: id || Date.now().toString(),
    name: document.getElementById('className').value.trim(),
    teacher: document.getElementById('classTeacher').value,
    room: document.getElementById('classRoom').value.trim(),
  };

  if (id) {
    const idx = classes.findIndex(c => c.id === id);
    if (idx > -1) classes[idx] = cls;
  } else {
    classes.push(cls);
  }

  DB.set('classes', classes);
  closeModal('classModal');
  renderClasses();
  showToast(id ? 'Class updated successfully!' : 'Class added successfully!');
}

function editClass(id) {
  const cls = DB.get('classes').find(c => c.id === id);
  if (!cls) return;
  document.getElementById('classId').value = cls.id;
  document.getElementById('className').value = cls.name;
  document.getElementById('classRoom').value = cls.room;
  openModal('classModal');
  setTimeout(() => { document.getElementById('classTeacher').value = cls.teacher; }, 50);
}

function deleteClass(id) {
  if (!confirm('Are you sure you want to delete this class?')) return;
  const classes = DB.get('classes').filter(c => c.id !== id);
  DB.set('classes', classes);
  renderClasses();
  showToast('Class deleted successfully!');
}

// ===== ATTENDANCE =====
function renderAttendance() {
  const dateEl = document.getElementById('attendanceDate');
  const classEl = document.getElementById('attendanceClass');
  const tbody = document.getElementById('attendanceTableBody');
  const empty = document.getElementById('attendanceEmpty');
  if (!tbody) return;

  const date = dateEl ? dateEl.value : '';
  const cls = classEl ? classEl.value : '';

  if (!date || !cls) {
    tbody.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  const students = DB.get('students').filter(s => s.class === cls && s.status !== 'Inactive');
  if (students.length === 0) {
    tbody.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  const attendance = DB.get('attendance');
  const existing = attendance.find(a => a.date === date && a.class === cls);

  tbody.innerHTML = students.map(s => {
    const record = existing?.records?.[s.id] || '';
    return `
      <tr class="table-row">
        <td class="px-5 py-3">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-semibold text-xs">${s.firstName[0]}${s.lastName[0]}</div>
            <span class="text-sm font-medium text-gray-700">${s.firstName} ${s.lastName}</span>
          </div>
        </td>
        <td class="px-5 py-3 text-sm text-gray-500">${s.roll}</td>
        <td class="px-5 py-3 text-center"><input type="radio" name="att_${s.id}" value="present" ${record === 'present' ? 'checked' : ''} class="w-4 h-4 text-emerald-600 accent-emerald-600"></td>
        <td class="px-5 py-3 text-center"><input type="radio" name="att_${s.id}" value="absent" ${record === 'absent' ? 'checked' : ''} class="w-4 h-4 text-red-600 accent-red-600"></td>
        <td class="px-5 py-3 text-center"><input type="radio" name="att_${s.id}" value="late" ${record === 'late' ? 'checked' : ''} class="w-4 h-4 text-amber-600 accent-amber-600"></td>
      </tr>
    `;
  }).join('');
}

function saveAttendance() {
  const date = document.getElementById('attendanceDate').value;
  const cls = document.getElementById('attendanceClass').value;
  if (!date || !cls) { showToast('Please select date and class!'); return; }

  const students = DB.get('students').filter(s => s.class === cls && s.status !== 'Inactive');
  const records = {};
  students.forEach(s => {
    const radio = document.querySelector(`input[name="att_${s.id}"]:checked`);
    if (radio) records[s.id] = radio.value;
  });

  const attendance = DB.get('attendance');
  const idx = attendance.findIndex(a => a.date === date && a.class === cls);
  const entry = { date, class: cls, records };

  if (idx > -1) attendance[idx] = entry;
  else attendance.push(entry);

  DB.set('attendance', attendance);
  showToast('Attendance saved successfully!');
}

// ===== GRADES =====
function renderGrades() {
  const classEl = document.getElementById('gradeClass');
  const subjectEl = document.getElementById('gradeSubject');
  const tbody = document.getElementById('gradesTableBody');
  const empty = document.getElementById('gradesEmpty');
  if (!tbody) return;

  const cls = classEl ? classEl.value : '';
  const subject = subjectEl ? subjectEl.value : '';

  if (!cls || !subject) {
    tbody.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  const students = DB.get('students').filter(s => s.class === cls && s.status !== 'Inactive');
  if (students.length === 0) {
    tbody.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  const grades = DB.get('grades');
  const existing = grades.find(g => g.class === cls && g.subject === subject);

  tbody.innerHTML = students.map(s => {
    const record = existing?.records?.[s.id] || {};
    const assign = record.assignment || '';
    const mid = record.midterm || '';
    const final = record.final || '';
    let total = '', grade = '';
    if (assign !== '' && mid !== '' && final !== '') {
      total = Math.round(parseFloat(assign) * 0.25 + parseFloat(mid) * 0.25 + parseFloat(final) * 0.5);
      if (total >= 90) grade = 'A+';
      else if (total >= 85) grade = 'A';
      else if (total >= 80) grade = 'A-';
      else if (total >= 75) grade = 'B+';
      else if (total >= 70) grade = 'B';
      else if (total >= 65) grade = 'B-';
      else if (total >= 60) grade = 'C+';
      else if (total >= 55) grade = 'C';
      else if (total >= 50) grade = 'C-';
      else grade = 'F';
    }
    return `
      <tr class="table-row">
        <td class="px-5 py-3">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-semibold text-xs">${s.firstName[0]}${s.lastName[0]}</div>
            <span class="text-sm font-medium text-gray-700">${s.firstName} ${s.lastName}</span>
          </div>
        </td>
        <td class="px-5 py-3 text-sm text-gray-500">${s.roll}</td>
        <td class="px-5 py-3 text-center"><input type="number" min="0" max="100" value="${assign}" data-student="${s.id}" data-type="assignment" class="w-16 px-2 py-1 border border-gray-200 rounded-lg text-sm text-center grade-input"></td>
        <td class="px-5 py-3 text-center"><input type="number" min="0" max="100" value="${mid}" data-student="${s.id}" data-type="midterm" class="w-16 px-2 py-1 border border-gray-200 rounded-lg text-sm text-center grade-input"></td>
        <td class="px-5 py-3 text-center"><input type="number" min="0" max="100" value="${final}" data-student="${s.id}" data-type="final" class="w-16 px-2 py-1 border border-gray-200 rounded-lg text-sm text-center grade-input"></td>
        <td class="px-5 py-3 text-center text-sm font-bold ${total !== '' ? (total >= 70 ? 'text-emerald-600' : total >= 50 ? 'text-amber-600' : 'text-red-600') : 'text-gray-400'}">${total !== '' ? total : '-'}</td>
        <td class="px-5 py-3 text-center"><span class="px-2 py-1 text-xs font-bold rounded-full ${grade.startsWith('A') ? 'bg-emerald-100 text-emerald-700' : grade.startsWith('B') ? 'bg-blue-100 text-blue-700' : grade.startsWith('C') ? 'bg-amber-100 text-amber-700' : grade === 'F' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-400'}">${grade || '-'}</span></td>
      </tr>
    `;
  }).join('');
}

function saveGrades() {
  const cls = document.getElementById('gradeClass').value;
  const subject = document.getElementById('gradeSubject').value;
  if (!cls || !subject) { showToast('Please select class and subject!'); return; }

  const records = {};
  document.querySelectorAll('.grade-input').forEach(input => {
    const sid = input.dataset.student;
    const type = input.dataset.type;
    if (!records[sid]) records[sid] = {};
    if (input.value !== '') records[sid][type] = parseFloat(input.value);
  });

  const grades = DB.get('grades');
  const idx = grades.findIndex(g => g.class === cls && g.subject === subject);
  const entry = { class: cls, subject, records };

  if (idx > -1) grades[idx] = entry;
  else grades.push(entry);

  DB.set('grades', grades);
  renderGrades();
  showToast('Grades saved successfully!');
}

// ===== FEES =====
function renderFees() {
  const fees = DB.get('fees');
  const searchEl = document.getElementById('feeSearch');
  const search = searchEl ? searchEl.value.toLowerCase() : '';
  const filtered = fees.filter(f => f.studentName.toLowerCase().includes(search) || f.class.toLowerCase().includes(search));

  const tbody = document.getElementById('feesTableBody');
  const empty = document.getElementById('feesEmpty');

  const paid = fees.filter(f => f.status === 'Paid').reduce((s, f) => s + parseFloat(f.amount), 0);
  const pending = fees.filter(f => f.status === 'Pending').reduce((s, f) => s + parseFloat(f.amount), 0);

  const feeCollected = document.getElementById('feeCollected');
  const feePending = document.getElementById('feePending');
  const feeTotal = document.getElementById('feeTotal');

  if (feeCollected) feeCollected.textContent = '$' + paid.toLocaleString();
  if (feePending) feePending.textContent = '$' + pending.toLocaleString();
  if (feeTotal) feeTotal.textContent = fees.length;

  if (!tbody) return;

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  tbody.innerHTML = filtered.map(f => `
    <tr class="table-row">
      <td class="px-5 py-3">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center text-amber-700 font-semibold text-xs">${f.studentName.split(' ').map(n=>n[0]).join('')}</div>
          <span class="text-sm font-medium text-gray-700">${f.studentName}</span>
        </div>
      </td>
      <td class="px-5 py-3 text-sm text-gray-500">${f.class}</td>
      <td class="px-5 py-3 text-sm font-semibold text-gray-700">$${parseFloat(f.amount).toLocaleString()}</td>
      <td class="px-5 py-3 text-sm text-gray-500">${f.date}</td>
      <td class="px-5 py-3">
        <span class="px-2.5 py-1 text-xs font-medium rounded-full ${f.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">${f.status}</span>
      </td>
      <td class="px-5 py-3">
        <div class="flex items-center gap-1">
          ${f.status === 'Pending' ? `<button onclick="markFeePaid('${f.id}')" class="p-1.5 hover:bg-emerald-50 rounded-lg text-emerald-600" title="Mark Paid"><i data-lucide="check-circle" class="w-4 h-4"></i></button>` : ''}
          <button onclick="deleteFee('${f.id}')" class="p-1.5 hover:bg-red-50 rounded-lg text-red-500" title="Delete"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
  lucide.createIcons();
}

function saveFee(e) {
  e.preventDefault();
  const fees = DB.get('fees');
  const students = DB.get('students');
  const studentId = document.getElementById('feeStudent').value;
  const student = students.find(s => s.id === studentId);
  if (!student) { showToast('Please select a student!'); return; }

  const id = document.getElementById('feeId').value;
  const fee = {
    id: id || Date.now().toString(),
    studentId: student.id,
    studentName: student.firstName + ' ' + student.lastName,
    class: student.class,
    amount: document.getElementById('feeAmount').value,
    date: new Date().toISOString().split('T')[0],
    status: document.getElementById('feeStatus').value,
    description: document.getElementById('feeDescription').value.trim(),
  };

  if (id) {
    const idx = fees.findIndex(f => f.id === id);
    if (idx > -1) fees[idx] = fee;
  } else {
    fees.push(fee);
  }

  DB.set('fees', fees);
  closeModal('feeModal');
  renderFees();
  showToast('Payment recorded successfully!');
}

function markFeePaid(id) {
  const fees = DB.get('fees');
  const idx = fees.findIndex(f => f.id === id);
  if (idx > -1) { fees[idx].status = 'Paid'; DB.set('fees', fees); }
  renderFees();
  showToast('Payment marked as paid!');
}

function deleteFee(id) {
  if (!confirm('Delete this payment record?')) return;
  DB.set('fees', DB.get('fees').filter(f => f.id !== id));
  renderFees();
  showToast('Payment deleted!');
}

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
}

// ===== INIT =====
function initApp() {
  initSampleData();

  // Set attendance date default
  const attendanceDate = document.getElementById('attendanceDate');
  if (attendanceDate) attendanceDate.value = new Date().toISOString().split('T')[0];

  populateSelects();

  // Render current page
  switch (currentPage) {
    case 'dashboard': renderDashboard(); break;
    case 'students': renderStudents(); break;
    case 'teachers': renderTeachers(); break;
    case 'classes': renderClasses(); break;
    case 'attendance': renderAttendance(); break;
    case 'grades': renderGrades(); break;
    case 'fees': renderFees(); break;
  }

  lucide.createIcons();

  // Auto-open modal if URL param ?action=add
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('action') === 'add') {
    const modalMap = {
      'students': 'studentModal',
      'teachers': 'teacherModal',
      'classes': 'classModal',
      'fees': 'feeModal'
    };
    const modalId = modalMap[currentPage];
    if (modalId) {
      setTimeout(() => openModal(modalId), 200);
    }
  }
}

initApp();