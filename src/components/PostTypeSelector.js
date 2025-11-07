import React from "react";
import { Form } from "semantic-ui-react"; //groups input elements neatly 

export default function PostTypeSelector({ postType, setPostType }) {
  return (
    <Form.Group inline>
      <label>Select Post Type:</label>
      <Form.Radio
        label="Question"
        value="question"
        checked={postType === "question"}
        onChange={() => setPostType("question")}
      />
      <Form.Radio
        label="Article"
        value="article"
        checked={postType === "article"}
        onChange={() => setPostType("article")}
      />
    </Form.Group>
  );
}
