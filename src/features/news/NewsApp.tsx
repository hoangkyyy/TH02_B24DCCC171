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
        const res = await axios.get(
          "https://api.spaceflightnewsapi.net/v4/articles?limit=10"
        );
        setArticles(res.data.results);
      } catch (err) {
        console.error(err);
        setError("Không tải được tin tức. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) return <p>Đang tải tin tức...</p>;
  if (error) return <p style={{ color: "#ef4444" }}>{error}</p>;

  return (
    <div style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>🛰️ Tin tức vũ trụ</h1>

      <div
        style={{
          display: "grid",
          gap: "20px",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        }}
      >
        {articles.map((a) => (
          <div
            key={a.id}
            style={{
              border: "1px solid #e2e8f0",
              borderRadius: "10px",
              background: "#fff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-3px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            {a.image_url && (
              <img
                src={a.image_url}
                alt={a.title}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                  borderBottom: "1px solid #e5e7eb",
                }}
              />
            )}

            <div style={{ padding: "14px 16px", flex: 1 }}>
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  marginBottom: "8px",
                  color: "#1e293b",
                }}
              >
                {a.title}
              </h3>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "13px",
                  marginBottom: "6px",
                }}
              >
                🕒 {new Date(a.published_at).toLocaleDateString("vi-VN")}
              </p>
              <p
                style={{
                  fontSize: "14px",
                  color: "#334155",
                  marginBottom: "10px",
                  textAlign: "justify",
                }}
              >
                {a.summary.length > 120
                  ? a.summary.slice(0, 120) + "..."
                  : a.summary}
              </p>
              <a
                href={a.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-block",
                  padding: "8px 12px",
                  background: "#2563eb",
                  color: "white",
                  borderRadius: "6px",
                  fontSize: "14px",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
              >
                Đọc thêm tại {a.news_site} →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
