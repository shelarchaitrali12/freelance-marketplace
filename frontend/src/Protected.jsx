import { useEffect, useState } from "react";
import axios from "axios";

function Protected() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProtected = async () => {
      try {
        const token = localStorage.getItem("token"); // get saved token

        const res = await axios.get("http://localhost:5000/api/protected", {
          headers: { Authorization: `Bearer ${token}` }, // send token
        });

        setMessage(res.data.message);
      } catch (err) {
        console.log(err.response?.data);
        setMessage("Access denied! Login first.");
      }
    };

    fetchProtected();
  }, []);

  return (
    <div>
      <h1>Protected Page</h1>
      <p>{message}</p>
    </div>
  );
}

export default Protected;