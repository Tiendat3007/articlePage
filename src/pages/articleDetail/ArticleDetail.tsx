import { useNavigate, useParams } from "react-router-dom";
import "./style.css";
import { useDispatch, useSelector } from "react-redux";
import type { appdispatch, rootType } from "../../store/store";
import type { ArticleType, UserType } from "../../utils/type";
import { useEffect, useState } from "react";
import { fetchPosts } from "../../store/slice/postSlice";
import { Avatar } from "antd";
import { LeftOutlined } from '@ant-design/icons';
import { fetchusers } from "../../store/slice/useSlice";


export default function ArticleDetail() {
  const dispatch = useDispatch<appdispatch>();
  const articles = useSelector((state: rootType) => state.posts.data);
    const users = useSelector((state: rootType) => state.users.data);

  const { id } = useParams();
  const navigate = useNavigate()
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (!articles.length) {
        await dispatch(fetchPosts());
        await dispatch(fetchusers())
      }
      setIsLoaded(true);
    };
    loadData();
  }, [dispatch, articles.length]);

  const post: ArticleType | undefined = articles.find(
    (f) => String(f.id) === String(id)
  );
const user:UserType = JSON.parse(localStorage.getItem("currentUser")||"{}")
  const comments = [
    {
      id: 1,
      user: "Anna",
      avatar: "https://i.pravatar.cc/40?img=2",
      text: "Very good!",
      likes: 15,
      replies: 6,
    },
    {
      id: 2,
      user: "Tom",
      avatar: "https://i.pravatar.cc/40?img=3",
      text: "Hello Rikkei!",
      likes: 8,
      replies: 2,
    },
  ];

  const totalLikes = comments.reduce((sum, c) => sum + c.likes, 0);
  const totalReplies = comments.reduce((sum, c) => sum + c.replies, 0);

  if (!isLoaded) {
    return (
      <h3 style={{ textAlign: "center", marginTop: "50px" }}>
        Đang tải bài viết...
      </h3>
    );
  }

  if (!post) {
    return (
      <h3 style={{ textAlign: "center", marginTop: "50px" }}>
        Bài viết không tồn tại 😢
      </h3>
    );
  }
   const userid: number |undefined  = articles.find(
    (f) => String(f.id) === String(id)
  )?.userId;
  const userName:UserType|undefined  = users.find(f=> String(f.id)===String(userid))
      const firstLetter = (userName?.firstName?.charAt(0)?.toUpperCase()) + (userName?.lastName?.charAt(0)?.toUpperCase() || "");

  return (

   <div>
<button style={{marginTop:"50px",marginLeft:"50px",width:"30px",height:"50px",backgroundColor:"white",border:"1px solid gray",borderRadius:"5px",cursor:"pointer",fontSize:"16px"}} onClick={()=>navigate(-1)}><LeftOutlined /></button>
     <div className="post_detail">
      
<Avatar style={{
   backgroundColor: "#fde3cf",
                    color: "#f56a00",
                    fontWeight: 600,
                    fontSize: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    lineHeight: "1",
                    padding:"20px"
}}
  className="avatar"
  {...(user?.avatar ? { src: user.avatar } : {})}
>
  {firstLetter}
</Avatar>

        
         

      <div className="post_box">
        <img
          src={post.image}
          alt={post.title}
          className="post_image"
          style={{
            width: "100%",
            borderRadius: "12px",
            marginBottom: "20px",
          }}
        />
<h2 className="post_title">{post.title}</h2>
          <p className="post_content">{post.content}</p>

    

        <div className="post_info">
          <p>
            <b>Category:</b> {post.category}
          </p>
          <p>
            <b>Status:</b> {post.status}
          </p>
          <p>
            <b>Date:</b> {new Date(post.date).toLocaleString()}
          </p>
          <p>
            <b>Mode:</b> {post.mood}
          </p>
      </div>
      

        <div className="post_actions">
          <span>{totalLikes} Likes</span>
          <span>{totalReplies} Replies</span>
        </div>
      </div>

      <div className="comment_section">
        <div className="comment_header">
          View all {comments.length} comments ⬇️
        </div>

        {comments.map((cmt) => (
          <div key={cmt.id} className="comment_item">
            <img
              src={cmt.avatar}
              alt={cmt.user}
              style={{ borderRadius: "50%" }}
            />
            <div className="comment_text">
              <p>
                <b>{cmt.user}</b>: {cmt.text}
              </p>
              <div className="comment_actions">
                <span>{cmt.likes} Likes</span>
                <span>{cmt.replies} Replies</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
   </div>
  );
}
