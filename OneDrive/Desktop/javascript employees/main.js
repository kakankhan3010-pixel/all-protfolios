let employees=[];
function addEmployees(){

            let name = document.getElementById("name").value;
            let position = document.getElementById("position").value;
            let salary = document.getElementById("salary").value;

    if(name==="" || position==="" || salary===""){
        alert("enter all details")
    }else{
        let employee ={
            name:name,
            opsition:position,
            salary:salary
        }

        employees.push(employee)
        showEmployees();
        document.getElementById("name").value="";
        document.getElementById("position").value="";
        document.getElementById("salary").value="";
    }

}

function showEmployees(){

    document.getElementById("employeeList").innerHTML = "";
    employees.map(function(employee,index){
        let li =`
        <li>
         name:${employee.name}|
         position:${employee.position}|
         salary:${employee.salary}

         <button onclick="deleteEmployee(${index})">delete</button>
         <button onclick="editEmployee(${index})">edit</button>
         </li>
        `;
        document.getElementById("employeeList").innerHTML+=li;
    });
}

function deleteEmployee(index){
    employees.splice(index, 1);
    showEmployees();

}

function editEmployee(index){
    document.getElementById("name").value =employees[index].name;
    document.getElementById("position").value =employees[index].position;
    document.getElementById("salary").value =employees[index].salary;
    employees.splice(index,1)
     showEmployees();
}

