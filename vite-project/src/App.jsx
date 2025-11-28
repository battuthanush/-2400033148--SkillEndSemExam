import React from "react";
import "./App.css";

export default function App() {
  // Two people with their own personal data + image URL + original google preview link
  const people = [
    {
      name: "Aarav Kumar",
      id: "STU001",
      age: 19,
      course: "B.Sc. Computer Science",
      city: "Hyderabad",
      imageUrl:
        "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTEyL3Jhd3BpeGVsb2ZmaWNlMl9waG90b19vZl95b3VuZ19pbmRpYW5fbWFuX3dpdGhfc3R1ZGVudF9iYWNrcGFja19mZDRjODAxYi05MjQxLTRiOTYtODM2Mi01ZWM1ZTBlYTAwMDUtbTRpNmdxcWcucG5n.png",
      sourceLink:
        "https://www.google.com/imgres?q=student%20images&imgurl=https%3A%2F%2Fimages.rawpixel.com%2Fimage_png_800%2FcHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTEyL3Jhd3BpeGVsb2ZmaWNlMl9waG90b19vZl95b3VuZ19pbmRpYW5fbWFuX3dpdGhfc3R1ZGVudF9iYWNrcGFja19mZDRjODAxYi05MjQxLTRiOTYtODM2Mi01ZWM1ZTBlYTAwMDUtbTRpNmdxcWcucG5n.png",
    },
    {
      name: "Nisha Reddy",
      id: "STU002",
      age: 18,
      course: "Inter 1st Year (AP Board)",
      city: "Vijayawada",
      imageUrl:
        "https://plus.unsplash.com/premium_photo-1682091992663-2e4f4a5534ba?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFsZSUyMHN0dWRlbnR8ZW58MHx8MHx8fDA=",
      sourceLink:
        "https://www.google.com/imgres?q=student%20images&imgurl=https%3A%2F%2Fplus.unsplash.com%2Fpremium_photo-1682091992663-2e4f4a5534ba%3Ffm%3Djpg%26q%3D60%26w%3D3000%26ixlib%3Drb-4.1.0%26ixid%3DM3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFsZSUyMHN0dWRlbnR8ZW58MHx8MHx8fDA%253D&imgrefurl=https%3A%2F%2Funsplash.com%2Fs%2Fphotos%2Fmale-student",
    },
  ];

  return (
    <div className="page">
      <h1 className="title">Students</h1>

      <div className="grid">
        {people.map((p) => (
          <div key={p.id} className="card">
            <a
              className="imgLink"
              href={p.sourceLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img className="avatar" src={p.imageUrl} alt={p.name} />
            </a>

            <div className="info">
              <h2 className="name">{p.name}</h2>
              <p>
                <strong>ID:</strong> {p.id}
              </p>
              <p>
                <strong>Age:</strong> {p.age}
              </p>
              <p>
                <strong>Course:</strong> {p.course}
              </p>
              <p>
                <strong>City:</strong> {p.city}
              </p>

              <a
                className="sourceLink"
                href={p.sourceLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                View original image page
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
