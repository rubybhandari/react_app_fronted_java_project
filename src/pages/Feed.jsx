import { useEffect, useState } from "react";
import { getCurrentUser, getPosts, savePosts, getUsers } from "../utils/storage";
import PostCard from "../components/PostCard";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const me = getCurrentUser();
  const users = getUsers();

  useEffect(() => {
    const list = getPosts().map(p => ({
      ...p,
      authorName: (users.find(u => u.id === p.authorId) || {}).name || "User"
    }));
    // newest first
    setPosts(list.sort((a, b) => b.createdAt - a.createdAt));
  }, [users]);

  function publish(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const post = {
      id: Date.now(),
      authorId: me.id,
      authorName: me.name,
      title, body,
      likes: [], favs: [], comments: [],
      createdAt: Date.now(),
    };
    const updated = [post, ...posts];
    savePosts(updated); setPosts(updated);
    setTitle(""); setBody("");
  }

  const favCount = posts.filter(p => p.favs.includes(me.id)).length;

  return (
    <section>
      <h1 className="h1">News Feed</h1>
      <div className="muted">Your favourites: {favCount}</div>

      <form className="card form" onSubmit={publish}>
        <input className="input" placeholder="Title…" value={title} onChange={e=>setTitle(e.target.value)} />
        <textarea className="textarea" rows={3} placeholder="Share something helpful…" value={body} onChange={e=>setBody(e.target.value)} />
        <button className="btn primary" type="submit">Publish</button>
      </form>

      <div className="grid">
        {posts.map(p => (
          <PostCard key={p.id} post={p} posts={posts} setPosts={setPosts} editable={p.authorId === me.id} />
        ))}
      </div>
    </section>
  );
}
