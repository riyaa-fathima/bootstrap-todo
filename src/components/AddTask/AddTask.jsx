
function AddTask({ input, setInput, tasks, setTasks }) {
  const handleInput = (e) => {
    setInput(e.target.value);
  };
  function handleClick() {
    setTasks([...tasks, { input: input, completed: false }]);
    setInput("");
  }
  return (
    <div className="">
      <h1>TO- DO LIST</h1>
      <input
        value={input}
        type="text"
        
        placeholder="add a new todo"
        onChange={handleInput}
        className="form-control"
        style={{
          backgroundColor: "#f0f8ff",
          borderColor: "#2196f3",    
          color: "#333",            
        }}
      />
      <button 
       style={{ backgroundColor: "#f0f8ff", color:  "#333",  borderColor: "#2196f3"}}
       onClick={handleClick}>
        add
      </button>
    </div>
  );
}
export default AddTask;
