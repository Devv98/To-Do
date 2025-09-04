import React from "react";
import { useRef } from "react";
import { useEffect } from "react";
import { useState } from "react";
import todo_icon from "../assets/todo_icon.png";
import "./Todo.css";
import TodoItems from "./TodoItems";

const Todo = () => {
  const [todoList, setTodoList] = useState(localStorage.getItem("todos") ? JSON.parse(localStorage.getItem("todos")) : []);
  const inputRef = useRef();

  const add = () => {
    const inputText = inputRef.current.value.trim();
    if (inputText === "") {
      return null;
    }
    const newTodo = {
      id: new Date().toISOString(),
      text: inputText,
      isCompleted: false,
    };
    setTodoList((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const deleteTodo = (id) =>{
      setTodoList((prev) =>{
        console.log(id)
          return prev.filter((todos) => todos.id !== id)                         
      })
  }

  const toggle = (id) =>{
    setTodoList((prev) =>{
      return prev.map((todos) =>{
        if(todos.id === id){
          return {...todos, isCompleted : !todos.isCompleted}
        }
        return todos;
      })
    })
  }

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todoList))
  },[todoList])

  return (
    <div className="container">
      <div className="todo-container">
        <img src={todo_icon} alt="" />
        <h1>To-Do-List</h1>
      </div>
      <div className="todo-container-input">
        <input ref={inputRef} type="text" placeholder="Add Your Task" />
        <button onClick={add}>Add +</button>
      </div>
      <div>
        {todoList.map((item, index) => {
          return (
            <TodoItems
              key={index}
              id={item.id}
              text={item.text}
              isCompleted={item.isCompleted}
              deleteTodo = {deleteTodo}
              toggle ={toggle}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Todo;
