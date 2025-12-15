let form=document.getElementById("student-form")
let Name=document.getElementById("name")
let StudentID=document.getElementById("StudentId")
let email=document.getElementById("email")
let contact=document.getElementById("contact")
let studentTableBody=document.getElementById("studentTableBody")

//An array for storing student objects 
let students=[]

form.addEventListener("submit",function(event){
    event.preventDefault();
    
    let student={
        name: Name.value,
        id:StudentID.value,
        email:email.value,
        contact:contact.value
    }
    students.push(student)
    
    // Adding the value from students to table body
    AddTablebody()
    
    // reset form
    form.reset()
})

function AddTablebody(){
     studentTableBody.innerHTML=""
     students.forEach(function(student){
        const row=document.createElement("tr")

        row.innerHTML=`
           <td>${student.name}</td>
           <td>${student.id}</td>
           <td>${student.email}</td>
           <td>${student.contact}</td>
           <td>--</td>
        `
        studentTableBody.appendChild(row)
     })
}