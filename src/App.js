// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Container, Menu } from "semantic-ui-react";
import PostPage from "./components/PostPage";
import FindQuestions from "./components/FindQuestion";

export default function App() {
  return (
    <Router>
      <Menu inverted>
        <Container>
          <Menu.Item header>DEV@Deakin</Menu.Item>
          <Menu.Item as={Link} to="/find">
            Home
          </Menu.Item>

          <Menu.Item as={Link} to="/post">
            Post
          </Menu.Item>
          </Container>
      </Menu>

      <Container style={{ marginTop: "2rem" }}>
        <Routes>
          <Route path="/" element={<FindQuestions />} /> 
          <Route path="/post" element={<PostPage />} />
          <Route path="/find" element={<FindQuestions />} />
        </Routes>
      </Container>
    </Router>
  );
}