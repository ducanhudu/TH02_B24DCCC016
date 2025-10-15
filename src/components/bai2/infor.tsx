import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

export default function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await axios.get<Student>(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        setStudent(res.data);
      } catch {
        setError("Không thể tải thông tin sinh viên ");
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  if (loading) return <p> Đang tải chi tiết...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!student) return <p>❌ Không tìm thấy sinh viên.</p>;

  return (
    <div className="container">
      <h2>👩 Chi tiết sinh viên</h2>
      <div className="card">
        <p>
          <strong>Tên:</strong> {student.name}
        </p>
        <p>
          <strong>Email:</strong> {student.email}
        </p>
        <p>
          <strong>Điện thoại:</strong> {student.phone}
        </p>
        <p>
          <strong>Website:</strong>{" "}
          <a
            href={`https://${student.website}`}
            target="_blank"
            rel="noreferrer"
            className="link"
          >
            {student.website}
          </a>
        </p>
      </div>

      <Link to="/bai2" className="link">
        ⬅ Quay lại danh sách
      </Link>
    </div>
  );
}
