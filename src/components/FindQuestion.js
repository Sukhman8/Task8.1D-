import React, { useEffect, useState } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";

export default function FindQuestions() {
  const [posts, setPosts] = useState([]);
  const [searchTitle, setSearchTitle] = useState("");
  const [filterTag, setFilterTag] = useState("");

  // Fetch posts from Firestore
  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setPosts(docs);
      },
      (err) => {
        console.error("Snapshot error:", err);
      }
    );

    return () => unsub();
  }, []);

  // Delete a post
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    await deleteDoc(doc(db, "posts", id));
  };

  // Filter posts by title and tag
  const filteredPosts = posts.filter((p) => {
    const matchesTitle = p.title
      .toLowerCase()
      .includes(searchTitle.toLowerCase());
    const matchesTag = filterTag
      ? p.tags?.some((tag) =>
          tag.toLowerCase().includes(filterTag.toLowerCase())
        )
      : true;
    return matchesTitle && matchesTag;
  });

  return (
    <div style={{ maxWidth: 800, margin: "2rem auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Find Posts</h2>

      {/* Search filters */}
      <div style={{ marginBottom: "1.5rem" }}>
        <input
          type="text"
          placeholder="Search by Title"
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="text"
          placeholder="Filter by Tag"
          value={filterTag}
          onChange={(e) => setFilterTag(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      {/* Posts list */}
      {filteredPosts.length === 0 ? (
        <p style={{ textAlign: "center", color: "#777" }}>No posts found.</p>
      ) : (
        filteredPosts.map((p) => (
          <div
            key={p.id}
            style={{
              backgroundColor: "#f7f9fc",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ marginBottom: "5px" }}>{p.title}</h3>
            <small style={{ color: "#555" }}>
              Tag: {p.tags?.join(", ") || "No tags"} <br />
              Date:{" "}
              {p.createdAt?.toDate
                ? p.createdAt.toDate().toLocaleString()
                : "Unknown"}
            </small>

            {p.imageBase64 && (
              <div style={{ marginTop: 10 }}>
                <img
                  src={p.imageBase64}
                  alt="post"
                  style={{ maxWidth: "100%", borderRadius: "6px" }}
                />
              </div>
            )}

            <div style={{ marginTop: "10px" }}>
              <button
                style={{
                  backgroundColor: "#c62828",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
                onClick={() => handleDelete(p.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
