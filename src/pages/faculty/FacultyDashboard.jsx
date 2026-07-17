import { useState } from "react";
import { useNavigate } from "react-router-dom";
import studentsData from "../../data/students.json";
import "../../css/faculty.css";

function FacultyDashboard() {

    const navigate = useNavigate();
    const [students] = useState(studentsData);
    const [studentId, setStudentId] = useState("");
    const [subject, setSubject] = useState("");
    const [marks, setMarks] = useState("");
    const [attendance, setAttendance] = useState("");
    const [remarks, setRemarks] = useState("");
    
    const logout = () => {
        if(window.confirm("Logout?")){
            navigate("/login");
        }
    };

    const saveReport = () => {
        if(studentId==="" || subject==="")
        {
            alert("Please fill all fields");
            return;
        }

        const reports = JSON.parse(localStorage.getItem("reports")) || [];

        reports.push({
            studentId,
            subject,
            marks,
            attendance,
            remarks
        });

        localStorage.setItem(
            "reports",
            JSON.stringify(reports)
        );

        alert("Report Saved Successfully");

        setStudentId("");
        setSubject("");
        setMarks("");
        setAttendance("");
        setRemarks("");

    };

    return (

        <div className="faculty-container">
            <header className="faculty-header">
                <h2>Student Report System</h2>
                <button onClick={logout}>
                    Logout
                </button>
            </header>
            <h2 className="faculty-title">
                Faculty Dashboard
            </h2>
            <div className="faculty-card">
                <h3>Enter Student Report</h3>
                <select
                    value={studentId}
                    onChange={(e)=>setStudentId(e.target.value)}
                >
                    <option value=""> Select Student  </option>
                    {
                        students.map((student)=>(
                            <option
                                key={student.id}
                                value={student.id}
                            >
                                {student.id} - {student.name}
                            </option>
                        ))
                    }

                </select>

                <input
                    type="text"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e)=>setSubject(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Marks"
                    value={marks}
                    onChange={(e)=>setMarks(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Attendance (%)"
                    value={attendance}
                    onChange={(e)=>setAttendance(e.target.value)}
                />

                <textarea
                    rows="4"
                    placeholder="Faculty Remarks"
                    value={remarks}
                    onChange={(e)=>setRemarks(e.target.value)}
                ></textarea>
                <button
                    className="save-btn"
                    onClick={saveReport}
                >
                    Save Report
                </button>
            </div>
        </div>
    );
}

export default FacultyDashboard;