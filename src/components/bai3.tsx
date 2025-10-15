import React, { useEffect, useState } from "react";
import axios from "axios";

interface Article {
  id: number;
  title: string;
  summary: string;
  url: string;
  image_url: string;
  published_at: string;
  news_site: string;
}

export default function NewsApp() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get<{ results: Article[] }>(
          "https://api.spaceflightnewsapi.net/v4/articles?limit=10"
        );
        setArticles(res.data.results);
      } catch {
        setError(" Không thể tải tin tức. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) return <p>Đang tải tin tức...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="container">
      <h2>Tin tức vũ trụ</h2>
      {articles.map((a) => (
        <div key={a.id} className="card">
          {a.image_url && (
            <img
              src={a.image_url}
              alt={a.title}
              width="100%"
              style={{
                maxHeight: "250px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "10px",
              }}
            />
          )}

          <h3>{a.title}</h3>
          <p className="small">{a.summary}</p>

          <a href={a.url} target="_blank" rel="noreferrer" className="link">
            Đọc thêm tại {a.news_site}
          </a>

          <p className="small" style={{ marginTop: "8px", color: "#666" }}>
            {new Date(a.published_at).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}
