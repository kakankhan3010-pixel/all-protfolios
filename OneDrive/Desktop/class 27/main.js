function calculator(marks){
    if(marks>=80){
        return "A+"
    }else if(marks>=70){
        return "A"
    }else if(marks>=60){
        return "B"
    }else if(marks>=50){
        return "C"
    }else{
        return "Fail"
    }
}

console.log(calculator(50))

let students=[];

function addStudent(){

   let name = document.getElementById("name").value;
   let classes = document.getElementById("class").value;
   let marks = document.getElementById("marks").value;

   if(name==="" || classes==="" || marks===""){
        alert("please enter all details")
   }else if (marks>=100 ||marks<=0) {
        alert("number is between 0-100")
   }
   else{
    let student={
        name:name,
        class:classes,
        marks:calculator(marks)
    }

    students.push(student)
    showStudent()
    document.getElementById("name").value="";
    document.getElementById("class").value="";
    document.getElementById("marks").value="";
   }
}

function showStudent(){
    document.getElementById("studentList").innerHTML="";
        students.map(function(student,index){
     let li =`
        <li>
         name:${student.name}|
         class:${student.class}|
         marks:${student.marks}

          <button onclick="deletestudent(${index})">delete</button>
          <button onclick="editstudent(${index})">edit</button>
             </li>
         `;
         document.getElementById("studentList").innerHTML+=li;
     });
 }

 function deletestudent(index){
    students.splice(index,1)
    showStudent()
 }


 function editstudent(index){
    Document.getElementById("name").value = students[index].name;
    Document.getElementById("class").value = students[index].class;
    Document.getElementById("marks").value = students[index].marks;

    students.splice(index,1)
    showStudent()
 }