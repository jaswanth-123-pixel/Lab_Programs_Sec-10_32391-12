import React from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
function App(){
return(
<div>
<h2 style={{textAlign:"center"}}>Student Management</h2>
<AddStudent/>
<StudentList/>
</div>
);
}
export default App;