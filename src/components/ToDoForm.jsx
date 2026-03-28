import React from 'react'
import { RiAddLargeLine } from "react-icons/ri";

const ToDoForm = () => {
  return (
    <>
        <form>
            <input type="text" name="todo-inputbox" id="todo-input-box" />
            <button type="submit"><RiAddLargeLine /></button>
        </form>
    </>


  )
}

export default ToDoForm