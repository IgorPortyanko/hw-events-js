export class Employe{

    constructor (name, position, age, salary, department, date, rating) {
        this.name = name
        this.position = position
        this.age = age
        this.salary = salary
        this.department = department
        this.date = date
        this.rating = rating
    }

    render(block) {
        let employe = `
            <tr>
                <td>${this.name}</td>
                <td>${this.position}</td>
                <td class="number">${this.age}</td>
                <td class="number">${this.salary}</td>
                <td>${this.department}</td>
                <td>${this.date}</td>
                <td class="number">${this.rating}</td>
            </tr>
        `
        block.insertAdjacentHTML('beforeend', employe)
    }
}