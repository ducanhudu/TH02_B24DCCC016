import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
}

export default function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get<Student[]>(
          "https://jsonplaceholder.typicode.com/users"
        );
        setStudents(res.data);
      } catch {
        setError("Không thể tải danh sách sinh viên ");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);
  return (
    <div className="container">
      <h2>Danh sách sinh viên</h2>
      <ul>
        {students.map((st) => (
          <li key={st.id}>
            <Link to={`/bai2/${st.id}`} className="link">
              {st.name}
            </Link>{" "}
            <span className="small">({st.email})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
