import { useEffect, useState } from "react";
import { getCurrentUser, getUsers, saveUsers, getPosts } from "../utils/storage";
import PostCard from "../components/PostCard";
import { savePosts } from "../utils/storage";

export default function Profile() {
  const me = getCurrentUser();
  const [name, setName] = useState(me.name || "");
  const [bio, setBio] = useState(me.bio || "");
  const [avatar, setAvatar] = useState(me.avatar || "");
  const [myPosts, setMyPosts] = useState([]);

  useEffect(() => {
    const mine = getPosts().filter(p => p.authorId === me.id).map(p => ({...p, authorName: me.name}));
    setMyPosts(mine.sort((a,b)=>b.createdAt-a.createdAt));
  }, [me.id, me.name]);

  function saveProfile(e) {
    e.preventDefault();
    const users = getUsers();
    const updated = users.map(u => u.id === me.id ? { ...u, name, bio, avatar } : u);
    saveUsers(updated);
    alert("Profile updated");
  }

  return (
    <section>
      <h1 className="h1">Your Profile</h1>

      <form className="card form" onSubmit={saveProfile}>
        <input className="input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Avatar URL (optional)" value={avatar} onChange={e=>setAvatar(e.target.value)} />
        <textarea className="textarea" rows={3} placeholder="Bio" value={bio} onChange={e=>setBio(e.target.value)} />
        <button className="btn primary" type="submit">Save Profile</button>
      </form>

      <h2 className="h1">Your Posts</h2>
      <div className="grid">
        {myPosts.map(p => (
          <PostCard key={p.id} post={p} posts={myPosts} setPosts={(list)=>{ setMyPosts(list); savePosts(list.concat(getPosts().filter(o=>o.authorId!==me.id))); }} editable />
        ))}
      </div>
    </section>
  );
}
