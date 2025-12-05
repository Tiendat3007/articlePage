import React, { useState, useEffect } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  Radio,
  Space,
  Button,
  message,
} from "antd";
import {
  SmileOutlined,
  FrownOutlined,
  BulbOutlined,
  CoffeeOutlined,
  CloudUploadOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { addPosts, fetchPosts, updatePost } from "../../store/slice/postSlice";
import { fetchEntries } from "../../store/slice/entries";
import type { ArticleType } from "../../utils/type";
import type { appdispatch, rootType } from "../../store/store";

const { TextArea } = Input;

interface AddArticleModalProps {
  isModalOpen: boolean;
  handleOk: () => void;
  handleCancel: () => void;
  editingPost?: ArticleType | null; 
  isEditMode?: boolean; 
}

const AddArticleModal: React.FC<AddArticleModalProps> = ({
  isModalOpen,
  handleOk,
  handleCancel,
  editingPost = null,
   isEditMode = false,
}) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch<appdispatch>();
  const entries = useSelector((state: rootType) => state.entries.data);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchEntries());
  }, [dispatch]);

useEffect(() => {
  if (isEditMode && editingPost) {
    form.setFieldsValue(editingPost);
    setImageUrl(editingPost.image || null);
  } else {
    form.resetFields();
    setImageUrl(null);
  }
}, [isEditMode, editingPost, form]);
  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "articles");

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dpqqpvzjv/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );
      const data = await res.json();
      if (data?.secure_url) {
        setImageUrl(data.secure_url);
        message.success("Upload ảnh thành công!");
      } else {
        throw new Error("Invalid upload response");
      }
    } catch (error) {
      console.error(error);
      message.error("Không thể upload ảnh!");
    } finally {
      setUploading(false);
    }
  };

  const onFinish = async (values: ArticleType) => {
    if (!imageUrl) {
      message.warning("Vui lòng upload ảnh trước!");
      return;
    }

    const stored = localStorage.getItem("currentUser");
    const user = stored ? JSON.parse(stored) : null;
    const userId = user?.id ?? 999999;

    const selectedEntry = entries.find(
      (e) => String(e.id) === String(values.entryId)
    );
    const categoryName = selectedEntry?.name || "Unknown";

    const newArticle: ArticleType = {
      ...values,
      id: editingPost ? String(editingPost.id) : String(Math.floor(Math.random() * 10000)),
      userId,
      category: categoryName,
      image: imageUrl,
      date: editingPost ? editingPost.date : new Date().toISOString(),
    };

    try {
      if (editingPost) {
        // ✅ Chế độ cập nhật
        await dispatch(updatePost(newArticle));
        message.success("Cập nhật bài viết thành công!");
      } else {
        // ✅ Chế độ thêm mới
        await dispatch(addPosts(newArticle));
        message.success("Thêm bài viết thành công!");
      }

      await dispatch(fetchPosts());
      form.resetFields();
      setImageUrl(null);
      handleOk();
    } catch (error) {
      console.error("Lỗi khi lưu bài viết!", error);
      message.error("Không thể lưu bài viết!");
    }
  };

  return (
    <Modal
      title={editingPost ? "Chỉnh sửa bài viết" : "Thêm bài viết mới"}
      open={isModalOpen}
      onCancel={handleCancel}
      footer={null}
      closable
    >
      <Form
        form={form}
        layout="vertical"
        autoComplete="off"
        onFinish={onFinish}
      >
        <Form.Item
          label="Title:"
          name="title"
          rules={[{ required: true, message: "Please enter the article title" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Article Category:"
          name="entryId"
          rules={[{ required: true, message: "Please select a category" }]}
        >
          <Select placeholder="Choose a category">
            {entries.map((entry) => (
              <Select.Option key={entry.id} value={entry.id}>
                {entry.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label="Mood:"
          name="mood"
          rules={[{ required: true, message: "Please select your mood" }]}
        >
          <Select placeholder="Choose your mood" optionLabelProp="label">
            <Select.Option
              value="Happy"
              label={
                <>
                  <SmileOutlined /> Happy
                </>
              }
            >
              Happy
            </Select.Option>
            <Select.Option
              value="Sad"
              label={
                <>
                  <FrownOutlined /> Sad
                </>
              }
            >
              Sad
            </Select.Option>
            <Select.Option
              value="Motivated"
              label={
                <>
                  <BulbOutlined /> Motivated
                </>
              }
            >
              Motivated
            </Select.Option>
            <Select.Option
              value="Relaxed"
              label={
                <>
                  <CoffeeOutlined /> Relaxed
                </>
              }
            >
              Relaxed
            </Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="Content:"
          name="content"
          rules={[{ required: true, message: "Please enter content" }]}
        >
          <TextArea rows={6} />
        </Form.Item>

        <Form.Item label="Status:" name="status" initialValue="public">
          <Radio.Group>
            <Radio value="public">Public</Radio>
            <Radio value="private">Private</Radio>
          </Radio.Group>
        </Form.Item>

        <div
          className="upload_box"
          onClick={() => document.getElementById("fileInput")?.click()}
        >
          <input
            type="file"
            id="fileInput"
            className="upload_input"
            onChange={handleImageUpload}
            accept="image/*"
            style={{ display: "none" }}
          />
          {!imageUrl ? (
            <label className="upload_label">
              <h1>
                <CloudUploadOutlined />
              </h1>
              <p>
                {uploading ? "Uploading..." : "Browse and choose the file to upload"}
              </p>
            </label>
          ) : (
            <div style={{ width: "100%", position: "relative" }}>
              <img
                src={imageUrl}
                alt="preview"
                style={{ width: "100%", borderRadius: 8, marginTop: 10 }}
              />
              <Button
                type="text"
                onClick={(e) => {
                  e.stopPropagation();
                  setImageUrl(null);
                }}
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  background: "#fff",
                  borderRadius: 999,
                }}
              >
                ✕
              </Button>
            </div>
          )}
        </div>

        <Form.Item>
          <Space style={{ marginTop: 16 }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={uploading}
              style={{
                backgroundColor: "#28A745",
                borderColor: "#28A745",
              }}
            >
              {editingPost ? "Update" : "Add"}
            </Button>
            <Button onClick={handleCancel}>Cancel</Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AddArticleModal;
