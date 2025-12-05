import { Layout, Input, Select, Space, Button, Table, Tooltip } from "antd";
import type { TableColumnsType } from "antd";
import {
  SearchOutlined,
  ArrowRightOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { appdispatch, rootType } from "../../../store/store";
import { deletePost, fetchPosts, updatePost } from "../../../store/slice/postSlice";
import AddForm from "../../../components/article/AddForm";
import type { ArticleType } from "../../../utils/type";
import "./managerArticle.css";

const { Header, Content } = Layout;

export default function ManagerArticle() {
  const articles = useSelector((state: rootType) => state.posts.data);
  const dispatch: appdispatch = useDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingPost, setEditingPost] = useState<ArticleType | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const filteredArticles: ArticleType[] = articles.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredArticles.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredArticles.slice(indexOfFirstPost, indexOfLastPost);

  const handlePrev = () => currentPage > 1 && setCurrentPage(currentPage - 1);
  const handleNext = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const handlePageClick = (page: number) => setCurrentPage(page);

  const handleChangeStatus = (value: string, record: ArticleType) => {
    dispatch(updatePost({ ...record, status: value }));
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleEdit = (record: ArticleType) => {
     if(String(record.userId) === "999999"){
      setEditingPost(record);
    setIsEditMode(true);
    setIsModalOpen(true);
    }else{
      alert("bài viết này là bài viết người dùng tạo không thể sửa!")
    }
  };

  const handleDelete = async (id: number) => {
  const userIdDelete = articles.find(f => +f.id === id)?.userId;
  
  if (String(userIdDelete) === "999999") {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này không?")) {
      await dispatch(deletePost(id));
      dispatch(fetchPosts()); 
    }
  } else {
    alert("Bài viết này là bài viết người dùng tạo không thể sửa!");
  }
};


  const showModal = () => setIsModalOpen(true);
  const handleOk = () => setIsModalOpen(false);
  const handleCancel = () => setIsModalOpen(false);

  // 🧱 Cấu hình bảng
  const columns: TableColumnsType<ArticleType> = [
    {
      title: "Ảnh",
      dataIndex: "image",
      key: "image",
      width: "100px",
      render: (url) => (
        <img
          src={url}
          alt="thumbnail"
          style={{
            width: 60,
            height: 60,
            borderRadius: 8,
            objectFit: "cover",
          }}
        />
      ),
    },
    {
      title: "Tiêu đề",
      dataIndex: "title",
      key: "title",
      width: 200,
      render: (text) => <b>{text}</b>,
    },
    {
      title: "Chủ đề",
      dataIndex: "category",
      key: "category",
      width: 150,
    },
    {
      title: "Nội dung",
      dataIndex: "content",
      key: "content",
      width: "300px",
      ellipsis: { showTitle: false },
      render: (content) => (
        <Tooltip placement="topLeft" title={content}>
          {content.length > 100 ? content.slice(0, 100) + "..." : content}
        </Tooltip>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      width: "100px",
      render: (status) => (
        <span
          style={{
            color: status === "public" ? "green" : "red",
            fontWeight: 600,
          }}
        >
          {status === "public" ? "Public" : "Private"}
        </span>
      ),
    },
    {
      title: "Chỉnh sửa trạng thái",
      key: "editStatus",
      width: "170px",
      render: (_, record) => (
        <Select
          defaultValue={record.status}
          onChange={(value) => handleChangeStatus(value, record)}
          style={{ width: 120 }}
          options={[
            { value: "public", label: "Public" },
            { value: "private", label: "Private" },
          ]}
        />
      ),
    },
    {
      title: "Hành động",
      key: "actions",
      width:"150px",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            style={{ backgroundColor: "#28A745" }}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>
          <Button danger onClick={() => handleDelete(+record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Header className="header_custom">
        <Input
          prefix={<SearchOutlined />}
          placeholder="Tìm bài viết theo tiêu đề hoặc chủ đề"
          className="search_input"
          value={searchTerm}
          onChange={handleSearch}
        />
      </Header>

      <Content className="content_custom">
        <div style={{ display: "flex", gap: "350px", marginBottom: "10px" }}>
          <button
            style={{
              marginLeft: "20px",
              borderRadius: "9999px",
              padding: "8px 15px",
              color: "white",
              backgroundColor: "#65558f",
              border: "none",
              cursor: "pointer",
            }}
            onClick={showModal}
          >
            ADD NEW ARTICLE
          </button>
          <h1>Quản lý bài viết</h1>
        </div>

        <Table<ArticleType>
          columns={columns}
          dataSource={currentPosts}
          pagination={false}
          rowKey="id"
          style={{ marginLeft: "20px" }}
        />

        {/* ⚙️ PHÂN TRANG */}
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
                        className={
                          currentPage === page ? "active_page" : ""
                        }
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
              border: "none",
              backgroundColor: "white",
              fontSize: "14px",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer"
            }}
          >
            Next <ArrowRightOutlined />
          </button>
        </div>

        <AddForm
          isModalOpen={isModalOpen}
          handleOk={handleOk}
          handleCancel={handleCancel}
          editingPost={editingPost}
          isEditMode={isEditMode}
        />
      </Content>
    </div>
  );
}
