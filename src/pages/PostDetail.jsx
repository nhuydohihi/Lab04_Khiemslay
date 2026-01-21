import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

export default function PostDetail() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { data: post, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

  if (loading) return <div className="loading">Đang tải nội dung...</div>;
  if (error) return <div className="error">Lỗi: {error}</div>;

  return (
    <div className="card" style={{ cursor: 'default', maxWidth: '800px', margin: '0 auto' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', background: '#64748b' }}>
        &larr; Quay lại
      </button>
      {post && (
        <>
          <h1 style={{ color: 'var(--primary)' }}>{post.title}</h1>
          <p style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>{post.body}</p>
          <hr style={{ margin: '2rem 0', borderColor: 'var(--border)' }} />
          <small>Post ID: {post.id} | Author ID: {post.userId}</small>
        </>
      )}
    </div>
  );
}