let students = [
  { id: 1, name: "Ana", grade: 18, email: "ana@edu.pe", career: "Software", phone: "999111222", status: "Activo" },
  { id: 2, name: "Luis", grade: 14, email: "luis@edu.pe", career: "Redes", phone: "988222333", status: "Inactivo" },
  { id: 3, name: "Pedro", grade: 16, email: "pedro@edu.pe", career: "Software", phone: "977333444", status: "Activo" }
];

function getAll() { return students; }

function getById(id) { return students.find(s => s.id === id); }

function create(student) {
  student.id = students.length + 1;
  students.push(student);
  return student;
}

function update(id, updateData) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updateData };
    return students[index];
  }
  return null;
}

function remove(id) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    return students.splice(index, 1)[0];
  }
  return null;
}

// NUEVO: Filtrar por estado
function listByStatus(status) {
  return students.filter(s => s.status === status);
}

// NUEVO: Filtrar por promedio (nota)
function listByGrade(grade) {
  return students.filter(s => s.grade === grade);
}

module.exports = { getAll, getById, create, update, remove, listByStatus, listByGrade };