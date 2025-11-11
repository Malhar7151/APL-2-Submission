export default function App() {
  return (
    <div className="container">
      <style>{`
        .container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          width: 100vw;
          background: #eaf6ff;
          font-family: Arial;
          text-align: center;
          box-sizing: border-box;
        }
        .card {
          background: linear-gradient( #2196f3);
          color: white;
          padding: 30px;
          border-radius: 12px;
          text-align: center;
          width: 70%;
          max-width: 700px;
          margin: 15px 0;
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }
        .card h1 {
          margin-bottom: 10px;
        }
        .card p {
          font-size: 15px;
          margin-bottom: 15px;
        }
        .btn {
          background: white;
          color: #2196f3;
          border: none;
          border-radius: 6px;
          padding: 10px 20px;
          font-weight: bold;
          cursor: pointer;
        }
      `}</style>

      <div className="card">
        <h1>Internal CSS</h1>
        <p>Internal CSS in React</p>
      </div>
            <div className="card">
        <h1>Our College</h1>
        <p>Dr. D.Y. Patil College Of Engineering</p>
        <button className="btn">Visit Website</button>
      </div>

      <div className="card">
        <h1>Our Courses</h1>
        <p>We offer Computer, Data Science, AIML and many more branches.</p>
        <button className="btn">Know More</button>
      </div>
    </div>
  );
}
