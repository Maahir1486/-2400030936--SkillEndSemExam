import React, { useState } from "react";

function FeedbackForm() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [rating, setRating] = useState("");
  const [comments, setComments] = useState("");
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !course || !rating || !comments || !file) {
      alert("Please fill all fields and upload a file.");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("course", course);
    formData.append("rating", rating);
    formData.append("comments", comments);
    formData.append("file", file);

    const res = await fetch("/submit-feedback", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (data.success) {
      setSuccess(true);
    } else {
      alert(data.message || "Error submitting feedback");
    }
  };

  return (
    <div>
      <h2>Student Feedback Form</h2>

      <form id="feedbackForm" onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        /><br /><br />

        <label>Course:</label>
        <input
          type="text"
          id="course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        /><br /><br />

        <label>Rating (1-5):</label>
        <input
          type="number"
          id="rating"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        /><br /><br />

        <label>Comments:</label><br />
        <textarea
          id="comments"
          value={comments}
          onChange={(e) => setComments(e.target.value)}
        ></textarea><br /><br />

        <label>Upload File:</label>
        <input
          type="file"
          id="file"
          onChange={(e) => setFile(e.target.files[0])}
        /><br /><br />

        <button type="submit">Submit</button>
      </form>

      {success && (
        <p id="successMessage" style={{ color: "green" }}>
          ✔ Feedback submitted successfully!
        </p>
      )}
    </div>
  );
}

export default FeedbackForm;
