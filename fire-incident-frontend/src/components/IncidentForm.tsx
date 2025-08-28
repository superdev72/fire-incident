import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Container, Button } from "react-bootstrap";
import { useIncidents } from "../api/useIncidents";

const IncidentForm: React.FC = () => {
  const { createIncident } = useIncidents();

  const IncidentSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
    incident_type: Yup.string().required("Type is required"),
  });

  return (
    <Container className="mt-4">
      <h2>Create Incident</h2>
      <Formik
        initialValues={{
          title: "",
          description: "",
          incident_type: "Fire",
          location: "",
          image: null as File | null,
        }}
        validationSchema={IncidentSchema}
        onSubmit={async (values, { resetForm }) => {
          const formData = new FormData();
          formData.append("title", values.title);
          formData.append("incident_type", values.incident_type);
          if (values.description)
            formData.append("description", values.description);
          if (values.location) formData.append("location", values.location);
          if (values.image) formData.append("image", values.image);

          await createIncident(formData);
          resetForm();
          alert("Incident submitted!");
        }}
      >
        {({ setFieldValue }) => (
          <Form>
            <div className="mb-3">
              <label>Title</label>
              <Field name="title" className="form-control" />
              <ErrorMessage
                name="title"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="mb-3">
              <label>Description</label>
              <Field
                as="textarea"
                name="description"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label>Type</label>
              <Field as="select" name="incident_type" className="form-select">
                <option value="Fire">Fire</option>
                <option value="Medical">Medical</option>
                <option value="Other">Other</option>
              </Field>
              <ErrorMessage
                name="incident_type"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="mb-3">
              <label>Location</label>
              <Field name="location" className="form-control" />
            </div>

            <div className="mb-3">
              <label>Image</label>
              <input
                type="file"
                className="form-control"
                onChange={(e) =>
                  setFieldValue("image", e.currentTarget.files?.[0] || null)
                }
              />
            </div>

            <Button type="submit" variant="primary">
              Submit
            </Button>
          </Form>
        )}
      </Formik>
    </Container>
  );
};

export default IncidentForm;
