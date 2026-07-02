console.log("--------> task 1");


let employees = [
    {
        name: "Naveen",
        id: 101,
        salary: 30000
    },
    {
        name: "John",
        id: 102,
        salary: 60000
    },
    {
        name: "Arun",
        id: 103,
        salary: 45000
    }
];

employees.sort((a, b) => a.salary - b.salary);
console.log("Employee Name :" + employees[employees.length - 1].name);
console.log("Employee Salary :" + employees[employees.length - 1].salary);




console.log("--------> task 2");

let searchId = 103;
let employeeFound = false;
employees.find((e, i, t) => {
    if (e.id === searchId) {
        console.log("Employee Found");
        console.log("Employee Name :" + e.name);
        console.log("Employee Salary :" + e.salary);
        employeeFound = true;
    }
})
if (!employeeFound) {
    console.log("Employee Not Found");
}





console.log("--------> task 3");

let bonus = 5000;
let updatedSalaries = employees.map((e, i, t) => {
    let final = e.salary + bonus;

    return console.log(` ${e.name} : ${final}`);
})

console.log("--------> task 4");

let employees_1 = [
    {
        name: "Naveen",
        experience: 2
    },
    {
        name: "John",
        experience: 7
    },
    {
        name: "Arun",
        experience: 5
    }
];


let updatedSalaries_1 = employees_1.map((e, i, t) => {
    if (e.experience >= 5) {
        console.log(`${e.name} : Senior Employee`);
    }
    else {
        console.log(`${e.name} : Junior Employee`);
    }
})

console.log("--------> task 5");

employees_1.forEach((e, i, t) => {
    return console.log(e.name);
});

console.log("--------> task 6");

employees.forEach((e, i, t) => {
    employees.sort((a, b) => a.id - b.id);
    return console.log(e.id);
});

console.log("--------> task 7");


let CompanyNetSalary = 0;
employees.forEach((e, i, t) => {
    CompanyNetSalary += e.salary;
});
console.log("Company Net Salary: " + CompanyNetSalary);


console.log("--------> task 8");

employees.forEach((e, i, t) => {
    if (e.salary > 40000) {
        console.log(`${e.name}`);
    }
});

console.log("--------> task 9");

employees.map((e, i, t) => {
    console.log(`${e.name} : ${e.salary + 5000}`);
});

console.log("--------> task 10");
employees.map((e, i, t) => {
    console.log(`Employee name : ${e.name} \nEmployee id : ${e.id} \nEmployee salary : ${e.salary} `);
})
console.log("--------> Bonus task");



let employees_2 = [
    {
        name: "Naveen",
        id: 101,
        salary: 30000
    },
    {
        name: "John",
        id: 102,
        salary: 60000
    },
    {
        name: "Arun",
        id: 103,
        salary: 45000
    }
];


let totalEmployees = 0;
employees_2.forEach((e, i, t) => {
    totalEmployees++;

});

console.log("Total Employees: " + totalEmployees);

employees_2.sort((a, b) => a.salary - b.salary);
console.log("Highest Salary Employee: " + employees_2[employees_2.length - 1].name + " : " + employees_2[employees_2.length - 1].salary);
console.log("Lowest Salary Employee: " + employees_2[0].name + " : " + employees_2[0].salary);

let totalSalary = 0;
employees_2.forEach((e, i, t) => {
    totalSalary += e.salary;
});
console.log("Total Salary: " + totalSalary);

console.log("Employees with salary greater than 40000: ");
employees_2.forEach((e, i, t) => {
    if (e.salary > 40000) {
        console.log(e.name + " : " + e.salary);
    }
});

let empId = 102;

employees_2.find((e, i, t) => {
    if (e.id == empId) {
        console.log("Employee Found" + "\n Employee Name: " + e.name + "\n Employee Salary: " + e.salary);
    }
});

console.log("Add ₹5,000 bonus to every employee and display the new salary.")
employees_2.map((e, i, t) => {
    console.log(`${e.name} : ${e.salary + 5000}`);
})
console.log("Print a professional employee report using template literals :")
employees_2.forEach((e, i, t) => {
    console.log(`Employee name : ${e.name} \nEmployee id : ${e.id} \nEmployee salary : ${e.salary} `);
});