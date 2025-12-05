import { Layout, Input, Button, Table, Form, Space, message } from "antd";
import "./style.css";
import type { appdispatch, rootType } from "../../../store/store";
import { useDispatch, useSelector } from "react-redux";
import type { EntriesType } from "../../../utils/type";
import type { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";
import { fetchEntries, addEntries, updateEntry, deleteEntry } from "../../../store/slice/entries";
import { deletePost, fetchPosts, updatePost } from "../../../store/slice/postSlice";

const { Content } = Layout;

export default function ManagerEntries() {
  const [form] = Form.useForm();
  const dispatch: appdispatch = useDispatch();
  const entries = useSelector((state: rootType) => state.entries.data);
  const articles = useSelector((state: rootType) => state.posts.data);

  const [editingEntry, setEditingEntry] = useState<EntriesType | null>(null);

  useEffect(() => {
    dispatch(fetchEntries());
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleAdd = (values: EntriesType) => {
    const newEntry = {
      id: String(Math.floor(Math.random() * 100000)),
      name: values.name,
    };
    dispatch(addEntries(newEntry))
      .unwrap()
      .then(() => {
        form.resetFields();
        message.success("Added category successfully!");
      });
  };

  const handleEdit = (record: EntriesType) => {
    setEditingEntry(record);
    form.setFieldsValue({ name: record.name });
  };

 const handleUpdate = async (values: EntriesType) => {
  if (!editingEntry) return;

  const oldName = editingEntry.name;
  const newName = values.name;

  const postsToUpdate = articles.filter(
    (p) => (p.category || "").toLowerCase() === oldName.toLowerCase()
  );

  if (postsToUpdate.length > 0) {
    if (!confirm(
      `Cập nhật danh mục "${oldName}"\n` +
      `Danh mục này có ${postsToUpdate.length} bài viết. Nếu tiếp tục, tất cả bài viết sẽ cập nhật category sang "${newName}".`
    )) return;

    try {
      await dispatch(updateEntry({ ...editingEntry, name: newName })).unwrap();

      for (const post of postsToUpdate) {
        await dispatch(updatePost({ ...post, category: newName })).unwrap();
      }

      setEditingEntry(null);
      form.resetFields();
      message.success(
        `Đã cập nhật danh mục "${oldName}" thành "${newName}" và ${postsToUpdate.length} bài viết liên quan.`
      );
    } catch (error) {
      console.error("Cập nhật thất bại, vui lòng thử lại!",error);
    }
  } else {
    try {
      await dispatch(updateEntry({ ...editingEntry, name: newName })).unwrap();
      setEditingEntry(null);
      form.resetFields();
      message.success(`Đã cập nhật danh mục "${oldName}" thành "${newName}".`);
    } catch (error) {
      console.error("Cập nhật thất bại, vui lòng thử lại!",error);
    }
  }
};

const handleDelete = async (id: string | number) => {
  const entryToDelete = entries.find((entry) => entry.id === id);
  if (!entryToDelete) return;

  const postsToDelete = articles.filter(
    (p) => (p.category || "").toLowerCase() === entryToDelete.name.toLowerCase()
  );

  if (postsToDelete.length > 0) {
    
    if (!confirm(
      `Xóa danh mục "${entryToDelete.name}"\n` +
      `Danh mục này có ${postsToDelete.length} bài viết. Nếu tiếp tục, tất cả bài viết sẽ bị xóa.`
    )) return;

    try {
      for (const post of postsToDelete) {
        await dispatch(deletePost(post.id)).unwrap();
      }
      await dispatch(deleteEntry(String(id))).unwrap();
      message.success(
        `Đã xóa danh mục "${entryToDelete.name}" và ${postsToDelete.length} bài viết.`
      );
    } catch (error) {
      console.error("Xóa thất bại, vui lòng thử lại!",error);
    }
  } else {
    try {
      await dispatch(deleteEntry(String(id))).unwrap();
      message.success(`Đã xóa danh mục "${entryToDelete.name}"!`);
    } catch (error) {
      console.error("Xóa thất bại, vui lòng thử lại!",error);
    }
  }
};

  const columns: ColumnsType<EntriesType> = [
    { title: "#", dataIndex: "id", key: "id", width: "20%" },
    { title: "Category Name", dataIndex: "name", key: "name", width: "50%" },
    {
      title: "Actions",
      key: "actions",
      width: "30%",
      render: (_, record) => (
        <Space>
          <Button onClick={() => handleEdit(record)} type="default">
            Edit
          </Button>
          <Button danger onClick={() => handleDelete(record.id)}>
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Content className="content_custom">
        <h2 className="page_title">📰 Manage Categories</h2>

        <Form
          form={form}
          layout="vertical"
          className="form_custom"
          onFinish={editingEntry ? handleUpdate : handleAdd}
        >
          <Form.Item
            label="Category Name:"
            name="name"
            rules={[{ required: true, message: "Please enter category name" }]}
            style={{ marginBottom: "5px" }}
          >
            <Input placeholder="Enter category name" />
          </Form.Item>

          <Button type="primary" htmlType="submit" className="add_btn">
            {editingEntry ? "Update Category" : "Add Category"}
          </Button>

          {editingEntry && (
            <Button
              style={{ marginLeft: "10px" }}
              onClick={() => {
                setEditingEntry(null);
                form.resetFields();
              }}
            >
              Cancel
            </Button>
          )}
        </Form>

        <div className="table_section">
          <h4 className="table_title">📋 Category List</h4>
          <Table<EntriesType>
            columns={columns}
            dataSource={entries}
            pagination={false}
            rowKey="id"
          />
        </div>
      </Content>
    </div>
  );
}
