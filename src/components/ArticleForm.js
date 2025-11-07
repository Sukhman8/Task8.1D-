// src/components/ArticleForm.js
import React, { useState } from "react";
import { Form, Button, Segment, Header } from "semantic-ui-react";
import { db } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

export default function ArticleForm() {
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [text, setText] = useState("");
  const [tags, setTags] = useState("");
  const [imageBase64, setImageBase64] = useState(null);

  // Convert image to Base64 Blob URL
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader(); //a built-in JavaScript API used to read files (like images, PDFs, etc.) from the user’s computer.
    reader.onloadend = () => {
      setImageBase64(reader.result); // This stores Base64 data
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !abstract || !text) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      await addDoc(collection(db, "posts"), {
        type: "article",
        title,
        abstract,
        content: text,
        tags: tags.split(",").map((t) => t.trim()),
        imageBase64, // store Base64 image data
        createdAt: Timestamp.now(),
      });

      alert(" Article uploaded successfully!");
      setTitle("");
      setAbstract("");
      setText("");
      setTags("");
      setImageBase64(null);
    } catch (error) {
      console.error("Error uploading article:", error);
      alert(" Failed to upload article. Check console for details.");
    }
  };

  return (
    <Segment>
      <Header as="h4">What do you want to ask or share</Header>
      <p style={{ color: "grey" }}>
        This section is designed based on the type of the post. For posting an <b>article</b>, fill the fields below.
      </p>

      <Form onSubmit={handleSubmit}>
        <Form.Input
          label="Title"
          placeholder="Enter a descriptive title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Form.Input
          label="Abstract"
          placeholder="Enter a 1-paragraph abstract"
          value={abstract}
          onChange={(e) => setAbstract(e.target.value)}
        />
        <Form.TextArea
          label="Article Text"
          placeholder="Enter article text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Form.Input
          label="Tags"
          placeholder="Add up to 3 tags (e.g. React, Firebase)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
        <Form.Input
          label="Upload Image"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        {imageBase64 && (
          <img
            src={imageBase64}
            alt="Preview"
            style={{ marginTop: 10, maxWidth: "100%", borderRadius: 10 }}
          />
        )}

        <Button type="submit" secondary>
          Post
        </Button>
      </Form>
    </Segment>
  );
}
