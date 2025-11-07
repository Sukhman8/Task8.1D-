import React, { useState } from "react";
import { Form, Button, Segment, Header } from "semantic-ui-react";
import { db } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

export default function QuestionForm() {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = async (e) => {  //async lets us use await for Firebase’s asynchronous operation
    e.preventDefault();// PREVENTS FROM REFRESHING

    // Validation before submitting
    if (!title.trim() || !details.trim() || !tags.trim()) {
      alert("Please fill in all fieldswhat is");
      return;
    }

    try {
      await addDoc(collection(db, "posts"), {
        type: "question",
        title: title.trim(),
        description: details.trim(),
        tags: tags.split(",").map((t) => t.trim()).filter((t) => t !== ""),
        createdAt: Timestamp.now(),
      });

      alert("Question posted successfully!");
      setTitle("");
      setDetails("");
      setTags("");
    } catch (error) {
      console.error("Error posting question:", error);
      alert("Failed to post question. Check console for details.");
    }
  };

  return (
    <Segment>
      <Header as="h4">What do you want to ask or share</Header>
      <p style={{ color: "grey" }}>
        This section is designed based on the type of the post. For posting a <b>question</b>, fill the fields below.
      </p>
      <Form onSubmit={handleSubmit}>
        <Form.Input
          label="Title"
          placeholder="Start your question with How, What, Why, etc."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Form.TextArea
          label="Describe your problem"
          placeholder="Describe your problem"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
        <Form.Input
          label="Tags"
          placeholder="Please add up to 3 tags (e.g., Java, React)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
        <Button type="submit" primary>
          Post
        </Button>
      </Form>
    </Segment>
  );
}
