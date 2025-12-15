let form=document.getElementById("student-form")
let Name=document.getElementById("name")
let StudentID=document.getElementById("StudentId")
let email=document.getElementById("email")
let contact=document.getElementById("contact")
let studentTableBody=document.getElementById("studentTableBody")
let submit_btn=document.querySelector(".submit-btn")

//getting students fro local storage if exists
let students=JSON.parse(localStorage.getItem("students"))||[]

//displaying students on page load
AddToTablebody()

//editing variables
let IsEdit=false
let EditIndex=null

form.addEventListener("submit",function(event){
    event.preventDefault();

    //Checking for validation
    if(!Isvalidation()){
        return
    }
    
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
    
    saveToLocalStorage()
    // Adding the value from students to table body
    AddToTablebody()
    
    // reset form
    form.reset()
})
//saving students data to local storage
  function saveToLocalStorage(){
    localStorage.setItem("students",JSON.stringify(students))
  }
//validating from inputs before adding to table
function Isvalidation(){
   let NameValue=Name.value.trim()
   let idvalue=StudentID.value.trim()
   let emailvalue=email.value.trim()
   let contactvalue=contact.value.trim()

   let nameRegex=/^[A-Za-z\s]+$/
   if(NameValue===""||!nameRegex.test(NameValue)){
    alert("name cannot be empty and contains only characters")
    return false
   }
   if(idvalue===""||isNaN(idvalue)){
    alert("Student ID must contain only numbers and also it should not be empty")
    return false
   }
   let emailregex=/^[^\s@]+@[^\s@]+\.[\s@]+$/
   if(!emailregex.test(emailvalue)){
    alert("please enter a valid email address")
    return false
   }
   if(isNaN(contactvalue) || contactvalue.length<10){
    alert("contact number should be atleast 10 digits and must contains only numbers")
    return false
   }
   //if it passes all validations
   return true
}

function AddToTablebody(){
     studentTableBody.innerHTML=""
     students.forEach(function(student,index){
        const row=document.createElement("tr")

        row.innerHTML=`
           <td>${student.name}</td>
           <td>${student.id}</td>
           <td>${student.email}</td>
           <td>${student.contact}</td>
           <td class="action">
               <button class="btn edit-btn" onclick="EditStudent(${index})">Edit</button>
               <button class="btn delete-btn" onclick="DeleteStudent(${index})">Delete</button>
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
    if(!confirm("Are you sure you want to delete this student Record?"))return

    students.splice(index,1)
    saveToLocalStorage()
    AddToTablebody()
 }
