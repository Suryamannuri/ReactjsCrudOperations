import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const CreateStudent = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [phone, setPhone] = useState("");
  const[validation,setValidation]=useState(false);

  const navigate = useNavigate();
  const handlesubit = (e) => {
    e.preventDefault();
    const studentData = { id, name, place, phone };
    console.log(studentData);

    fetch("http://localhost:8001/students", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(studentData),
    })
      .then((res) => {
        alert("Student is Saved SucessFully");
        navigate("/");
      })
      .catch((err) => console.log(err.message));
  };

  return (
    <div>
      <h1>Add New Student</h1>
      <form action="" onSubmit={handlesubit}>
        <label htmlFor="id">ID:</label>
        <input
          type="text"
          name="id"
          id="id"
          value={id}required
          onChange={(e) => setId(e.target.value)}
          onMouseDown={()=>setValidation(true)}
        />
        {id.length===0 && validation && <span>Please Enter Your id</span>}
        <br />
        <br />
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          name="name"
          id="name"
          value={name}required
          onChange={(e) => setName(e.target.value)}
           onMouseDown={()=>setValidation(true)}
        />
        {name.length===0 && validation && <span>Please Enter Your Name</span>}

        <br />
        <br />
        <label htmlFor="place">Palce:</label>
        <input
          type="text"
          name="place"
          id="place"
          value={place}
          required
          onChange={(e) => setPlace(e.target.value)}
           onMouseDown={()=>setValidation(true)}
        />
        {place.length===0 && validation && <span>Please Enter Your place</span>}
        <br />
        <br />
        <label htmlFor="phone">Phone:</label>
        <input
          type="text"
          name="place"
          id="place"
          value={phone}required
          onChange={(e) => setPhone(e.target.value)}
           onMouseDown={()=>setValidation(true)}
        />
        {phone.length===0 && validation && <span>Please Enter Your phone</span>}
        <br />
        <br />
        <div>
          <button id="b1">Save</button>
          <button id="b2">
            <Link to="/">Back</Link>
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateStudent;
