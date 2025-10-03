import { useEffect } from "react";
import { useState } from "react";

function App() {
  // const [title, setTitle] = useState("");
  // const [desc, setDesc] = useState("");

  const [allTodo, setAllTodo] = useState([]);
  const [singleTodo, setSingleTodo] = useState({ title: "", desc: "" });

  function handledToDo() {
    if (!singleTodo.title || !singleTodo.desc) {
      return;
    }
    // setAllTodo((preval) => [...preval, singleTodo]);
    setAllTodo([...allTodo, singleTodo]);
    saveTodoLocalStore([...allTodo, singleTodo]);
  }

  function deleteTodo(i) {
    let newArr = [...allTodo];
    newArr.splice(i, 1);
    saveTodoLocalStore(newArr);
    setAllTodo(newArr);
  }

  function saveTodoLocalStore(todo) {
    localStorage.setItem("todo", JSON.stringify(todo));
  }

  function getTodoFromLocalStroe() {
    let data = JSON.parse(localStorage.getItem("todo")) || [];
    setAllTodo(data);
  }

  useEffect(() => {
    getTodoFromLocalStroe();
  }, []);

  return (
    <div className="bg-purple-300 min-h-screen max-w-screen text-center">
      <h1 className="text-4xl pt-10">Todo List</h1>
      <div className="mt-10">
        <input
          className="text-2xl px-4 py-2 focus:outline-none capitalize rounded-lg"
          type="text"
          placeholder="title"
          onChange={(e) =>
            setSingleTodo((preval) => ({ ...preval, title: e.target.value }))
          }
        />
        <br />
        <br />
        <input
          className="text-2xl px-4 py-2 focus:outline-none capitalize rounded-lg"
          type="text"
          placeholder="desc"
          onChange={(e) =>
            setSingleTodo((preval) => ({ ...preval, desc: e.target.value }))
          }
        />
        <br />
        <br />
        <button
          className="text-2xl bg-purple-900 text-white py-2 px-[6.3rem] rounded-lg"
          onClick={handledToDo}
        >
          Add ToDo
        </button>
      </div>

      <div className="w-[100%] sm:w-[70%] md:w-[60%] lg:w-[40%] mx-auto py-10">
        {allTodo.map((data, i) => (
          <div
            key={i}
            className=" bg-purple-400/85 m-4 p-3 flex justify-around rounded-lg"
          >
            <div className="flex gap-6 w-[70%] overflow-hidden">
              <h2 className="text-2xl">{i + 1}.</h2>
              <div className="flex flex-col items-start gap-1">
                <h1 className="capitalize text-3xl font-medium">
                  {data.title}
                </h1>
                <h3 className="text-xl text-gray-700/100">{data.desc}</h3>
              </div>
            </div>
            <button
              onClick={() => deleteTodo(i)}
              className="capitalize text-2xl bg-red-600 text-white px-5 m-2 rounded-lg flex justify-end items-center"
            >
              Delete
              <i className="fi fi-rs-trash px-4"></i>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
