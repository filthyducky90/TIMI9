function getRandomInt() {
    return Math.floor(Math.random() * 6);
}
function getEmail(name, company) {
let email = name + "@" + company + ".is"
return email;
}

let companies = ["Bónus", "Hagkaup", "Olís", "Stórkaup", "Zara"];
console.log(companies.length);
companies.push("Eldum rétt")
getEmail("Kalli", "Zara");


let employee = {
    name: "Gunnar Helgason",
    age: 36,
    country: "Iceland",
    company: companies[getRandomInt()]
}

let employee2 =  {
    name: "Felix Bergsson",
    age: 26,
    country: "Iceland",
    company: companies[getRandomInt()]
}

let employee3 =  {
    name: "Gísli Marteinn",
    age: 16,
    country: "Iceland",
    company: companies[getRandomInt()]
}
let employees = [employee, employee2, employee3];
employees.forEach(tempEmployee => 
    console.log(getEmail(tempEmployee.name, tempEmployee.company)
));
//let firstEmployee = employees.find(emp => emp.age > 25);
//console.log(firstEmployee);
//companies.forEach(company => console.log("Fyrirtæki:" + company));

//1. Print only employee names.
let output = document.getElementById("output");



employees.forEach(tempEmployee => {
    const div = document.createElement("div");
    div.className = tempEmployee.company;
    output.appendChild(div);

    const pname = document.createElement("p");
    pname.textContent = "Nafn: " +tempEmployee.name;
    div.appendChild(pname);

    const page = document.createElement("p");
    page.textContent = "Aldur: " +tempEmployee.age;
    div.appendChild(page);
    
    const pcountry = document.createElement("p");
    pcountry.textContent = "Land: " +tempEmployee.country;
    div.appendChild(pcountry);

    const pemail = document.createElement("p");
    pemail.textContent = "Email: " + getEmail(tempEmployee.name, tempEmployee.company);
    div.appendChild(pemail);

    
}
)
// Bónus bleikur bakrunnur
// Hagkaup Appelsínugulur
// Olís grænn
// Zara svartur með hvítum stöfum
// Eldum rétt ljósgrænn

//employees.forEach(tempEmployee => {
  //  console.log(tempEmployee.name),
    //console.log(tempEmployee.company)
    //}
//);

//2. Count how many employees work at each company.
let companyCounts = {};

employees.forEach(currentEmployee => {
    if(!companyCounts[currentEmployee.company]) {
         companyCounts[currentEmployee.company] = 0;
    }
    companyCounts[currentEmployee.company]++;
    }
);
console.log(companyCounts);

//3. Print only the names of employees older than 25.
employees.forEach(currentEmployee => {
    console.log("Now processing user:" + currentEmployee.name);
    if(currentEmployee.age > 25) {
        console.log("Yes he meets the requirements!!!");
        console.log(currentEmployee.name);
        } else {
            console.log("Sorry you are not old enough... little boy")
            }
})





