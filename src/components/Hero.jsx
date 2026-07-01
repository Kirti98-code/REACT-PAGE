function Hero() {
  return (
    <div className="hero">
      <h2>Welcome to Student Management System</h2>
      <p>Keep records of students in one place.</p>

      <button onClick={() => alert("Welcome to Student Management System!")}>
        View Students
      </button>
    </div>
  );
}

export default Hero;