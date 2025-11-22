export default function App() {
  function handleClick(): void {
    alert("Button clicked!");
  }

  return (
    <div>
      <h1>Micro Project 1</h1>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}
