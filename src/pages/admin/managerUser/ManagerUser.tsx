  import { Layout, Input } from "antd";
  import { Table, Avatar, Tag } from "antd";
  import type { TableColumnsType } from "antd";
  import { SearchOutlined,SortAscendingOutlined, ArrowDownOutlined,ArrowRightOutlined,ArrowLeftOutlined  } from "@ant-design/icons";
  import React from "react";
  import "./style.css";
  import { useDispatch, useSelector } from "react-redux";
  import type { appdispatch, rootType } from "../../../store/store";
  import { useEffect, useState } from "react";
  import { fetchusers } from "../../../store/slice/useSlice";
  import type { UserType } from "../../../utils/type";

  const { Header, Content } = Layout;

  const columns: TableColumnsType<UserType> = [
  {
    title: (
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        Name <SortAscendingOutlined style={{ fontSize: 16, opacity: 0.7 }} />
      </div>
    ),
    dataIndex: "name",
    key: "name",
    width: 300,
    render: (_, record) => {
      const firstLetter = record.lastName?.charAt(0)?.toUpperCase() || "";
      return (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar src={record.avatar}>{firstLetter}</Avatar>
          <div>
            <div style={{ fontWeight: 500 }}>
              {record.firstName} {record.lastName}
            </div>
            <div style={{ color: "#888", fontSize: 13 }}>
              @{record.firstName?.toLowerCase() || ""}{record.lastName?.toLowerCase() || ""}
            </div>
          </div>
        </div>
      );
    },
    sorter: (a, b) => a.lastName.localeCompare(b.lastName),
  },
    {
        title: (
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        Status <ArrowDownOutlined style={{ fontSize: 16, opacity: 0.7 }} />
      </div>
    ),
      dataIndex: "status",
      key: "status",
      width: "173px",
      render: (status: boolean) => (
        <Tag color={status ? "green" : "red"}>
          {status ? "Hoạt động" : "Ngưng hoạt động"}
        </Tag>
      ),
    },
    {
      title: "Email address",
      dataIndex: "email",
      key: "email",
      render: (email: string) => (
        <a href={`mailto:${email}`} style={{ color: "gray" }}>
          {email}
        </a>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: () => (
        <div style={{ display: "flex", gap: 8 }}>
          <Tag style={{ color: "#8b5cf6" ,display:"inline-block",padding:"3px 12px",borderRadius:"999999px"}} color="purple">block</Tag>
          <Tag style={{ color: "#1677ff" , display:"inline-block",padding:"3px 12px",borderRadius:"999999px" }} color="blue">unblock</Tag>
        </div>
      ),
    },
  ];



  export default function ManagerArticle() {
       const [searchTerm, setSearchTerm] = useState("");
    
    const users = useSelector((state: rootType) => state.users.data);
    const dispatch: appdispatch = useDispatch();

    useEffect(() => {
      dispatch(fetchusers());
    }, [dispatch]);
  const filterUser:UserType[] = users.filter(
  (item) =>
    item.lastName.toLowerCase().includes(searchTerm) &&
    item.role ==="user"
);  
const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  const totalPages = Math.ceil(filterUser.length / postsPerPage);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value.toLowerCase());
  };
  

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentUsers = filterUser.slice(indexOfFirstPost, indexOfLastPost);

    return (
      <div>
      <Header className="header_custom">
        <button>
          Team members <code className="length-user">{users.length-1} users</code>{" "}
        </button>
        <Input
          prefix={<SearchOutlined />}
          placeholder="  Search User"
          className="input-search"
           value={searchTerm}
          onChange={handleSearch}
        />
      </Header>

      <Content className="content_custom">
        <Table<UserType>
          columns={columns}
          dataSource={currentUsers}
          pagination={false}
        />

        <div className="pagination">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            style={{
              border: "none",
              backgroundColor: "white",
              fontSize: "14px",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
            }}
          >
            <ArrowLeftOutlined /> Previous
          </button>

          <div className="pages">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((page) => {
                if (page <= 3) return true;
                if (page === totalPages) return true;
                if (Math.abs(page - currentPage) <= 1) return true;
                return false;
              })
              .reduce<number[]>((acc, page) => {
                if (!acc.includes(page)) acc.push(page);
                return acc;
              }, [])
              .map((page, idx, arr) => {
                const prev = arr[idx - 1];
                const isDots = prev && page - prev > 1;

                return (
                  <React.Fragment key={page}>
                    {isDots && <span className="dots">...</span>}
                    <span
                      className={currentPage === page ? "active_page" : ""}
                      onClick={() => handlePageClick(page)}
                    >
                      {page}
                    </span>
                  </React.Fragment>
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
      </Content>
    </div>
    );
  }
