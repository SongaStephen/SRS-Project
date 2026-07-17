import { useState } from "react";
import { useNavigate } from "react-router-dom";
import studentsData from "../../data/students.json";
import "../../css/admin.css";

function AdminDashboard() {
const navigate = useNavigate();

const [students, setStudents] = useState(() => {

    const savedStudents = localStorage.getItem("students");

    return savedStudents
        ? JSON.parse(savedStudents)
        : studentsData;

});

const [search, setSearch] = useState("");
const [id, setId] = useState("");
const [name, setName] = useState("");
const [department, setDepartment] = useState("");
const [year, setYear] = useState("");
const [email, setEmail] = useState("");

const logout = () => {
    if(window.confirm("Are you sure you want to logout?")){
        navigate("/login");
    }
};

const filteredStudents = students.filter((student) =>
  student.name.toLowerCase().includes(search.toLowerCase()) ||
  student.department.toLowerCase().includes(search.toLowerCase()) ||
  student.id.toString().includes(search)
);
const deleteStudent = (id)=>{
    if(window.confirm("Delete Student?")){
        const updatedStudents = students.filter( student => student.id !== id);
        setStudents(updatedStudents);
        localStorage.setItem( "students",JSON.stringify(updatedStudents));
    }
}
const addStudent = () => {
  if (
    id === "" ||  name === "" || department === "" ||  year === "" || email === "") {
    alert("Please fill all fields");
    return;
  }
  const newStudent = {id: Number(id), name, department, year, email  };
  const updatedStudents = [...students, newStudent];

setStudents(updatedStudents);

localStorage.setItem(
    "students",
    JSON.stringify(updatedStudents)
);
  setId("");  setName("");  setDepartment("");  setYear("");  setEmail("");
};
  return (
    <div className="container">

      <header className="header">
        <h2>Student Report System</h2>

        <div className="admin-info">
          <span>Welcome, Admin</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <nav className="menu">
        <button>Dashboard</button>
        <button>Students</button>
        <button>Faculty</button>
        <button>Reports</button>
      </nav>
      <section className="cards">
        <div className="card">
          <h3>Total Students</h3>
          <p>250</p>
        </div>
        <div className="card">
          <h3>Total Faculty</h3>
          <p>20</p>
        </div>
        <div className="card">
          <h3>Reports Generated</h3>
          <p>245</p>
        </div>
        <div className="card">
          <h3>Attendance</h3>
          <p>95%</p>
        </div>
      </section>
      <section className="table-section">
        <div className="table-header">
          <h3>Student Details</h3>
          <div>
            <input   type="text"   placeholder="Search Student..."   value={search}
                                     onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="student-form">

            <input type="number" placeholder="ID" value={id} onChange={(e)=>setId(e.target.value)} />

            <input type="text" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)}/>

            <input  type="text"    placeholder="Department"  value={department}
                onChange={(e)=>setDepartment(e.target.value)} />

              <input   type="text"   placeholder="Year"  value={year}
                  onChange={(e)=>setYear(e.target.value)}    />

              <input  type="email"  placeholder="Email"  value={email}
                  onChange={(e)=>setEmail(e.target.value)}   />

            <button onClick={addStudent}>  Add Student  </button>
            </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Year</th>
              <th>Email</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>

  {filteredStudents.map((student) => (

    <tr key={student.id}>
      <td>{student.id}</td>
      <td>{student.name}</td>
      <td>{student.department}</td>
      <td>{student.year}</td>
      <td>{student.email}</td>
      <td>
        <button>Edit</button>
      </td>
      <td> <button onClick={()=> deleteStudent(student.id)}>Delete</button> </td>
    </tr>

  ))}

</tbody>

        </table>

      </section>

    </div>
  );
}

export default AdminDashboard;