import { useEffect, useState } from "react";
import Footer from "../../components/footer/Footer";
import Header from "../../components/header/HeaderComponent";
import "./style.css";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeftOutlined, ArrowRightOutlined } from "@ant-design/icons";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { appdispatch, rootType } from "../../store/store";
import { fetchPosts } from "../../store/slice/postSlice";
import { fetchEntries } from "../../store/slice/entries";

export default function HomePage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch<appdispatch>();
  const articles = useSelector((state: rootType) => state.posts.data);
  const entries = useSelector((state: rootType) => state.entries.data);

  useEffect(() => {
    const loadData = async () => {
      try {
        await Promise.all([
          dispatch(fetchPosts()),
          dispatch(fetchEntries()),
        ]);
      } catch (error) {
        console.error("Lỗi tải dữ liệu:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [dispatch]);

  const filteredPosts = articles.filter((a) => {
    const matchCategory =
      selectedCategory === "All" || a.category === selectedCategory;
    const matchSearch = a.title
      .toLowerCase()
      .includes(searchKeyword.toLowerCase());
    return matchCategory && matchSearch;
  });

  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  const handleSearch = (value: string) => {
    setSearchKeyword(value);
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="home_all">
        <div className="loading_box">
          <div className="spinner"></div>
          <p>Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="home_all">
        <p>Không có bài viết nào được tìm thấy.</p>
      </div>
    );
  }

  return (
    <div className="home_all">
      <Header onSearch={handleSearch} />
      <h2 style={{ padding: "0 170px" }}>Recent blog posts</h2>

      <section className="recent_posts">
        <div className="recent_grid">
          {articles[0] && (
            <Link
              style={{ textDecoration: "none" }}
              to={`/article/${articles[0].id}`}
            >
              <div className="recent_main">
                <img src={articles[0].image} alt={articles[0].title} />
                <div className="text-card">
                  <p id="date">
                    Date:{" "}
                    {new Date(articles[0].date).toLocaleDateString("vi-VN")}
                  </p>
                  <h3 style={{ marginBottom: "-10px" }}>
                    {articles[0].title}
                  </h3>
                  <p>
                    {articles[0].content.length > 200
                      ? articles[0].content.slice(0, 200) + "..."
                      : articles[0].content}
                  </p>
                  <span
                    className={`tag ${String(articles[0].category)
                      .replace(/&/g, "")
                      .replace(/\s+/g, "-")
                      .toLowerCase()}`}
                  >
                    {articles[0].category}
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className="recent_side">
            {articles.slice(1, 3).map((a) => (
              <Link
                key={a.id}
                style={{ textDecoration: "none" }}
                to={`/article/${a.id}`}
              >
                <div className="side_item">
                  <img src={a.image} alt={a.title} />
                  <div className="side_text">
                    <p id="date">
                      Date: {new Date(a.date).toLocaleDateString("vi-VN")}
                    </p>
                    <h4>{a.title}</h4>
                    <p>
                      {a.content.length > 120
                        ? a.content.slice(0, 120) + "..."
                        : a.content}
                    </p>
                    <span
                      className={`tag ${String(a.category)
                        .replace(/&/g, "")
                        .replace(/\s+/g, "-")
                        .toLowerCase()}`}
                    >
                      {a.category}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All posts */}
      <section className="all_posts">
        <div className="all_header">
          <a href="#" className="active" style={{ color: "#6d28d9" }}>
            All blog posts
          </a>
          <a
            href="#"
            onClick={() => {
              navigate("/my-posts");
            }}
          >
            All my posts
          </a>
        </div>

        <div className="category_filter">
          {["All", ...entries.map((e) => e.name)].map((cat) => (
            <span
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }}
              className={selectedCategory === cat ? "active" : ""}
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="post_grid">
          {currentPosts.map((post) => (
            <div key={post.id} className="post_card">
              <Link
                style={{ textDecoration: "none" }}
                to={`/article/${post.id}`}
              >
                <img src={post.image} alt={post.title} />
                <div className="text-card">
                  <p id="date">
                    Date: {new Date(post.date).toLocaleDateString("vi-VN")}
                  </p>
                  <h3 style={{ marginBottom: "-10px" }}>{post.title}</h3>
                  <p>
                    {post.content.length > 230
                      ? post.content.slice(0, 230) + "..."
                      : post.content}
                  </p>
                </div>
              </Link>
              <span
                className={`tag ${String(post.category)
                  .replace(/&/g, "")
                  .replace(/\s+/g, "-")
                  .toLowerCase()}`}
              >
                {post.category}
              </span>
            </div>
          ))}
        </div>

        <div className="pagination">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            style={{
              fontSize: "14px",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
            }}
          >
            <ArrowLeftOutlined /> Previous
          </button>

          <div className="pages">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((page) => {
                if (page === 1 || page === totalPages) return true;
                if (Math.abs(page - currentPage) <= 1) return true;
                if (currentPage <= 3 && page <= 3) return true;
                if (currentPage >= totalPages - 2 && page >= totalPages - 2)
                  return true;
                return false;
              })
              .map((page, idx, arr) => {
                const prev = arr[idx - 1];
                if (prev && page - prev > 1) {
                  return (
                    <React.Fragment key={`dots-${page}`}>
                      <span className="dots">...</span>
                      <span
                        className={currentPage === page ? "active_page" : ""}
                        onClick={() => handlePageClick(page)}
                      >
                        {page}
                      </span>
                    </React.Fragment>
                  );
                }

                return (
                  <span
                    key={page}
                    className={currentPage === page ? "active_page" : ""}
                    onClick={() => handlePageClick(page)}
                  >
                    {page}
                  </span>
                );
              })}
          </div>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            style={{
              fontSize: "14px",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer",
            }}
          >
            Next <ArrowRightOutlined />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
