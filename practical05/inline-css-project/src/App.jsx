export default function App() {
  const container = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    width: '100vw',                
    background: '#f0f8ff',
    textAlign: 'center',
    fontFamily: 'Arial',
    boxSizing: 'border-box'    
  };

  const card = {
    width: '80%',               
    margin: '15px 0',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    background: '#ffffff'
  };

  const button = {
    marginTop: '10px',
    padding: '10px 20px',
    border: 'none',
    background: '#4CAF50',
    color: 'white',
    borderRadius: '5px',
    cursor: 'pointer'
  };

  return (
    <div style={container}>
      <h1>Inline CSS</h1>
      <p>Inline CSS in React</p>

      <div style={card}>
        <h2>Our College</h2>
        <p>Dr. D.Y. Patil College Of Engineering</p>
        <button style={button}>Visit Website</button>
      </div>

      <div style={card}>
        <h2>Our Branches</h2>
        <p>Computer Science & Engineering</p>
        <p>Data Science Engineering</p>
        <p>AIML Engineering</p>
        <p>ENTC Engineering</p>
        <p>Mechanical Engineering</p>
        <p>Civil Engineering</p>
        <p>Chemical Engineering</p>
        <button style={button}>Learn More</button>
      </div>
    </div>
  );
}
