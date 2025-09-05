// Simple localStorage helpers for users, posts, sessions, moods, cycles

const LS_KEYS = {
  users: "wc_users",
  posts: "wc_posts",
  session: "wc_session",
  moods: "wc_moods",
  cycles: "wc_cycles",
  chats: "wc_chats"
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getUsers() {
  return read(LS_KEYS.users, []);
}
export function saveUsers(list) {
  write(LS_KEYS.users, list);
}
export function getChatsFor(userId) {
  const all = read(LS_KEYS.chats, {});
  return all[userId] || [];
}
export function saveChatsFor(userId, messages) {
  const all = read(LS_KEYS.chats, {});
  all[userId] = messages;
  write(LS_KEYS.chats, all);
}


export function getPosts() {
  return read(LS_KEYS.posts, []);
}
export function savePosts(list) {
  write(LS_KEYS.posts, list);
}

export function getMoods() {
  return read(LS_KEYS.moods, []);
}
export function saveMoods(list) {
  write(LS_KEYS.moods, list);
}

export function getCycles() {
  return read(LS_KEYS.cycles, []);
}
export function saveCycles(list) {
  write(LS_KEYS.cycles, list);
}

// session (current user id)
export function setCurrentUser(user) {
  if (!user) {
    localStorage.removeItem(LS_KEYS.session);
    return;
  }
  write(LS_KEYS.session, { id: user.id });
}
export function getCurrentUser() {
  const s = read(LS_KEYS.session, null);
  if (!s) return null;
  const users = getUsers();
  return users.find(u => u.id === s.id) || null;
}

// seed the store if empty
(function seed() {
  const users = getUsers();
  if (users.length === 0) {
    const demo = {
      id: Date.now(),
      name: "Anita",
      username: "anita",
      password: "1234",
      bio: "Wellness first.",
      avatar: "",
    };
    saveUsers([demo]);
    savePosts([{
      id: Date.now() + 1,
      authorId: demo.id,
      title: "Welcome to WomanCare",
      body: "Hydrate, stretch, and breathe. You're doing great.",
      likes: [],
      favs: [],
      comments: [],
      createdAt: Date.now(),
    }]);
  }
})();
