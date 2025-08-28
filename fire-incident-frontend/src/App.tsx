import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import IncidentForm from "./components/IncidentForm";
import IncidentList from "./components/IncidentList";
import { Container, Nav } from "react-bootstrap";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Container className="mt-3">
        <Nav>
          <Nav.Item>
            <Nav.Link as={Link} to="/create">
              Create Incident
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link as={Link} to="/list">
              Incident List
            </Nav.Link>
          </Nav.Item>
        </Nav>
        <Routes>
          <Route path="/create" element={<IncidentForm />} />
          <Route path="/list" element={<IncidentList />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
};

export default App;
