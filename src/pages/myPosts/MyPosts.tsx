import { useEffect, useState } from "react";
import Footer from "../../components/footer/Footer";
import Header from "../../components/header/HeaderComponent";
import "./myPost.css";
import { Link } from "react-router-dom";
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import AddForm from "../../components/article/AddForm"
import { useDispatch, useSelector } from "react-redux";
import type { appdispatch, rootType } from "../../store/store";
import { fetchPosts } from "../../store/slice/postSlice";
import type { ArticleType, UserType } from "../../utils/type";


export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
 const [editingPost, setEditingPost] = useState<ArticleType | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
    const [searchKeyword, setSearchKeyword] = useState("");

 
  const posts = useSelector((state:rootType)=>state.posts.data)
  const dispatch:appdispatch=useDispatch()
 
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;
  useEffect(() => {
  dispatch(fetchPosts());
}, [dispatch]);

const currentUser: UserType | null = JSON.parse(localStorage.getItem("currentUser") || "null");

const myPosts = currentUser && posts.length > 0
  ? posts.filter(p => String(p.userId) === String(currentUser.id) &&
      p.title.toLowerCase().includes(searchKeyword.toLowerCase())
)
  : [];

const totalPages = Math.ceil(myPosts.length / postsPerPage);
const startIndex = (currentPage - 1) * postsPerPage;
const currentPosts = myPosts.slice(startIndex, startIndex + postsPerPage);

 const showModal = () => {
    if(currentUser){
      setIsModalOpen(true);
    }else{
      alert("bạn phải đăng nhập mới có thể thêm bài viết!")
    }
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleEdit = (record: ArticleType) => {
      setEditingPost(record);
    setIsEditMode(true);
    setIsModalOpen(true);
    
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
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
  return (
        <div>
            <Header onSearch={handleSearch}/>

    <div className="home_all">

      <h1
        onClick={showModal}
        style={{
          textAlign: "center",
          fontSize: "40px",
          fontWeight: "400",
          color: "#297efb",
          marginTop: "20px",
          cursor: "pointer",
        }}
      >
        ADD NEW ARTICLE
      </h1>

      <section className="all_posts">
        <div className="post_grid">
          {currentPosts.length>0 ?
          currentPosts.map((post) => (
            <div key={post.id} className="post_card">
              <Link
                style={{ textDecoration: "none" }}
                to={`/article/${post.id}`}
              >
                <img src={post.image} alt={post.title} />
                <div className="text-card">
                  <p id="date" className="date-edit">
                    Date: {new Date(post.date).toLocaleDateString("vi-VN")}
                  </p>
                  <h3 style={{marginBottom:"-10px"}}>{post.title}</h3>
                  <p>{post.content.length > 230 ? post.content.slice(0, 230) + "..." : post.content}</p>
                </div>
              </Link>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span
                  className={`tag ${String(post.category)
                    .replace(/&/g, "")
                    .replace(/\s+/g, "-")
                    .toLowerCase()}`}
                >
                  {post.category}
                </span>
                <button className="btn-edit" onClick={()=>handleEdit(post)}>Edit your post</button>
              </div>
            </div>
          )):
            <div className="no_posts">
  <i className="fas fa-folder-open"></i>
  <p>Chưa có bài viết nào...</p>
</div>

          }
        </div>

       {currentPosts.length>0 ? 
        <div className="pagination">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            style={{
              border: "none",
              backgroundColor: "white",
              fontSize: "14px",
cursor: currentPage === 1 ? "not-allowed" : "pointer"
            }}
          >
            <ArrowLeftOutlined /> Previous
          </button>

          <div className="pages">
            {Array.from({ length: totalPages }, (_, i) => (
              <span
                key={i + 1}
                className={currentPage === i + 1 ? "active_page" : ""}
                onClick={() => handlePageClick(i + 1)}
              >
                {i + 1}
              </span>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            style={{
              border: "none",
              backgroundColor: "white",
              fontSize: "14px",
cursor: currentPage === totalPages ? "not-allowed" : "pointer"
            }}
          >
            Next <ArrowRightOutlined />
          </button>
        </div> :
        ""
        }
      </section>

      <Footer />
     <AddForm
          isModalOpen={isModalOpen}
          handleOk={handleOk}
          handleCancel={handleCancel}
          editingPost={editingPost}
          isEditMode={isEditMode}
        />
    </div>
    
        </div>
  );
}
