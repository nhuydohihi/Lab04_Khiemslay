import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

export default function Dashboard() {
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

  if (loading) return <div className="loading">Đang tải danh sách bài viết...</div>;
  if (error) return <div className="error">Lỗi: {error}</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Bài viết mới nhất</h2>
      <div className="post-grid">
        {posts && posts.slice(0, 12).map(post => (
          <Link to={`/dashboard/post/${post.id}`} key={post.id} className="card">
            <h3>{post.title}</h3>
            <p>{post.body.substring(0, 100)}...</p>
          </Link>
        ))}
      </div>
    </div>
  );
}