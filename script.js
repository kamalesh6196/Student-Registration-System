let form=document.getElementById("student-form")
let Name=document.getElementById("name")
let StudentID=document.getElementById("StudentId")
let email=document.getElementById("email")
let contact=document.getElementById("contact")
let studentTableBody=document.getElementById("studentTableBody")
let submit_btn=document.querySelector(".submit-btn")

//An array for storing student objects 
let students=[]

//editing variables
let IsEdit=false
let EditIndex=null

form.addEventListener("submit",function(event){
    event.preventDefault();
    
    let student={
        name: Name.value,
        id:StudentID.value,
        email:email.value,
        contact:contact.value
    }
    if(IsEdit){
        //update existing student
         students[EditIndex]=student;
         IsEdit=false;
         EditIndex=null;
         submit_btn.textContent="Add Student"

    }
    else{
        //Add new student
       students.push(student)
    }
    
    
    // Adding the value from students to table body
    AddToTablebody()
    
    // reset form
    form.reset()
})

function AddToTablebody(){
     studentTableBody.innerHTML=""
     students.forEach(function(student,index){
        const row=document.createElement("tr")

        row.innerHTML=`
           <td>${student.name}</td>
           <td>${student.id}</td>
           <td>${student.email}</td>
           <td>${student.contact}</td>
           <td>
               <button onclick="EditStudent(${index})">Edit</button>
               <button onclick="DeleteStudent(${index})">Delete</button>
           </td>
        `
        studentTableBody.appendChild(row)
     })
 
}

//Editing student details
function EditStudent(index){

    let student=students[index];
      Name.value=student.name;
      StudentID.value=student.id;
      email.value=student.email;
      contact.value=student.contact;

    IsEdit=true;
    EditIndex=index
    submit_btn.textContent="Update student"
 }

 //deleting student records
 function DeleteStudent(index){
    students.splice(index,1)
    AddToTablebody()
 }
