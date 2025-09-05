import { getCurrentUser, savePosts } from "../utils/storage";

export default function PostCard({ post, posts, setPosts, editable }) {
  const user = getCurrentUser();

  function toggleLike() {
    const has = post.likes.includes(user.id);
    post.likes = has ? post.likes.filter(id => id !== user.id) : [...post.likes, user.id];
    const updated = posts.map(p => p.id === post.id ? post : p);
    savePosts(updated); setPosts(updated);
  }

  function toggleFav() {
    const has = post.favs.includes(user.id);
    post.favs = has ? post.favs.filter(id => id !== user.id) : [...post.favs, user.id];
    const updated = posts.map(p => p.id === post.id ? post : p);
    savePosts(updated); setPosts(updated);
  }

  function addComment(text) {
    const t = text.trim();
    if (!t) return;
    post.comments = [...post.comments, { id: Date.now(), userId: user.id, text: t }];
    const updated = posts.map(p => p.id === post.id ? post : p);
    savePosts(updated); setPosts(updated);
  }

  function remove() {
    if (!window.confirm("Delete this post?")) return;
    const updated = posts.filter(p => p.id !== post.id);
    savePosts(updated); setPosts(updated);
  }

  function edit() {
    const title = window.prompt("Edit title", post.title) || post.title;
    const body = window.prompt("Edit content", post.body) || post.body;
    const updated = posts.map(p => p.id === post.id ? { ...p, title, body } : p);
    savePosts(updated); setPosts(updated);
  }

  return (
    <article className="card post">
      <div className="post-header">
        <div className="avatar">{(post.authorName || "U").charAt(0)}</div>
        <div>
          <div className="post-author">{post.authorName}</div>
          <div className="post-title">{post.title}</div>
        </div>
        <div className="spacer" />
        {editable && (
          <div className="row-gap">
            <button className="btn ghost" onClick={edit}>Edit</button>
            <button className="btn ghost" onClick={remove}>Delete</button>
          </div>
        )}
      </div>

      <p className="post-body">{post.body}</p>

      <div className="post-actions">
        <button className="btn" onClick={toggleLike}>❤️ {post.likes.length}</button>
        <button className="btn" onClick={toggleFav}>⭐ {post.favs.length}</button>
      </div>

      <CommentBox onSubmit={addComment} />
      <ul className="comments">
        {post.comments.map(c => (
          <li key={c.id} className="comment">💬 {c.text}</li>
        ))}
      </ul>
    </article>
  );
}

function CommentBox({ onSubmit }) {
  let inputRef = null;
  return (
    <div className="comment-box">
      <input
        className="input"
        placeholder="Write a comment…"
        ref={(r) => (inputRef = r)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSubmit(inputRef.value);
            inputRef.value = "";
          }
        }}
      />
      <button
        className="btn"
        onClick={() => { onSubmit(inputRef.value); inputRef.value = ""; }}
      >Post</button>
    </div>
  );
}
