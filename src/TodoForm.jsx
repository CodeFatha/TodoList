import { useState } from 'react'
import './styles.css'   

export function TodoForm({addTodo}) {
  const [newItem, setNewItem] = useState('')
  const handleSubmit = (e) => {
    e.preventDefault()
    if (newItem === '') return
    addTodo(newItem)
    setNewItem('')
  }
  return (
    <form onSubmit={handleSubmit} className="new-item-form">
      <div className="form-row"></div>
      <label htmlFor="item">Add new item:</label>
      <input value={newItem} onChange={(e) => setNewItem(e.target.value)} id="item" type="text" placeholder="Add new item" />
      <button className='btn' type="submit">Add</button>
    </form>
  )
}