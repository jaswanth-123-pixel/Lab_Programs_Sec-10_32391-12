import React,{useState} from "react";
import axios from "axios";
function AddStudent(){
const [student,setStudent]=useState({name:"",email:"",course:""});
const handleChange=e=>{setStudent({...student,[e.target.name]:e.target.value});};
const submit=()=>{
axios.post("http://localhost:8080/students",student)
.then(()=>{alert("Student Added");setStudent({name:"",email:"",course:""});});
};
return(
<div style={{textAlign:"center"}}>
<input name="name" placeholder="Name" value={student.name} onChange={handleChange}/>
<input name="email" placeholder="Email" value={student.email} onChange={handleChange}/>
<input name="course" placeholder="Course" value={student.course} onChange={handleChange}/>
<button onClick={submit}>Add Student</button>
</div>
);
}
export default AddStudent;