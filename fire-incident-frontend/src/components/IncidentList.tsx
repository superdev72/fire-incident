import React from "react";
import { Container, Table, Spinner } from "react-bootstrap";
import { useIncidents } from "../api/useIncidents";

const IncidentList: React.FC = () => {
  const { incidents, loading } = useIncidents();

  return (
    <Container className="mt-4">
      <h2>Incidents</h2>
      {loading ? (
        <Spinner animation="border" />
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Location</th>
              <th>Created</th>
              <th>Image</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map((inc) => (
              <tr key={inc.id}>
                <td>{inc.title}</td>
                <td>{inc.incident_type}</td>
                <td>{inc.location || "-"}</td>
                <td>{new Date(inc.created_at).toLocaleString()}</td>
                <td>
                  {inc.image ? (
                    <img
                      src={`http://localhost:8000/${inc.image}`}
                      alt="incident"
                      width="80"
                    />
                  ) : (
                    "No image"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default IncidentList;
