import {employees} from './employees.js'
import {Employe} from './Employe.js'

const table = document.getElementById('sortableTable')
const tableBody = document.getElementById('sortableTableBody')

const arrEmployees = []

employees.forEach(el => {
    let employe = new Employe(el.name, el.position, el.age, el.salary, el.department, el.date, el.rating)
    arrEmployees.push(employe)
})

arrEmployees.forEach(el => el.render(tableBody))


function sortTable(columnIndex, type, asc = true) {
  let sorted = [...arrEmployees];

  sorted.sort((a, b) => {
    let valA, valB;

    switch (columnIndex) {
      case 0: valA = a.name; valB = b.name; break;
      case 1: valA = a.position; valB = b.position; break;
      case 2: valA = a.age; valB = b.age; break;
      case 3: valA = a.salary; valB = b.salary; break;
      case 4: valA = a.department; valB = b.department; break;
      case 5: valA = new Date(a.date); valB = new Date(b.date); break;
      case 6: valA = a.rating; valB = b.rating; break;
    }

    if (type === 'number' || type === 'date') {
      return asc ? valA - valB : valB - valA;
    } else {
      return asc
        ? valA.localeCompare(valB, 'uk')
        : valB.localeCompare(valA, 'uk');
    }
  });

    tableBody.innerHTML = '';
    sorted.forEach(el => el.render(tableBody));
}

let sortDirections = {};

document.querySelectorAll('#sortableTable th.sortable').forEach((th) => {
  th.addEventListener('click', () => {
    let column = +th.dataset.column;
    let type = th.dataset.type;

    sortDirections[column] = !sortDirections[column];
    sortTable(column, type, sortDirections[column]);
  });
});