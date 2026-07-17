import { useNavigate } from "react-router-dom";
import studentsData from "../../data/students.json";
import "../../css/student.css";

function StudentDashboard() {

    const navigate = useNavigate();
    const username = localStorage.getItem("loggedStudent");

    const student = studentsData.find(
        s => s.name.toLowerCase().includes(username?.toLowerCase())
    ) || studentsData[0];

    const reports = JSON.parse(localStorage.getItem("reports")) || [];
        const student1 = studentsData[0];
        const studentReports = reports.filter(report => Number(report.studentId) === student1.id);

    const logout = () => {
        localStorage.removeItem("loggedStudent");
        navigate("/login");
    };

    return (

        <div className="student-container">

            <header className="student-header">

                <h2>Student Report System</h2>

                <button onClick={logout}>
                    Logout
                </button>

            </header>

            <h2 className="welcome">

                Welcome {student.name}

            </h2>

            <div className="profile-card">

                <h3>Student Information</h3>

                <p><b>ID :</b> {student.id}</p>

                <p><b>Name :</b> {student.name}</p>

                <p><b>Department :</b> {student.department}</p>

                <p><b>Year :</b> {student.year}</p>

                <p><b>Email :</b> {student.email}</p>

            </div>

            <div className="marks-card">

                <h3>Report Card</h3>

                <table>

                    <thead>

                        <tr>

                            <th>Subject</th>

                            <th>Marks</th>

                            <th>Attendance</th>

                            <th>Remarks</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            studentReports.length === 0 ?

                            <tr>

                                <td colSpan="4">

                                    No Report Available

                                </td>

                            </tr>

                            :

                            studentReports.map((report,index)=>(

                                <tr key={index}>

                                    <td>{report.subject}</td>

                                    <td>{report.marks}</td>

                                    <td>{report.attendance}%</td>

                                    <td>{report.remarks}</td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default StudentDashboard;