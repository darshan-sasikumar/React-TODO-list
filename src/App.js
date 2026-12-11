import Footer from "./Component/Footer";
import Search from "./Component/Search";
import Main from "./Component/Main";
import Header from "./Component/Header";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
let user = "Daily plan-TODO"
const APIURL = "http://localhost:3500/items"
const [items, setItems] = useState([])
const [search, setSearch] = useState("")
const [newItem, setNewItem] = useState("")
const [filter, setFilter] = useState("all")

useEffect(()=>{
    const fetchData = async ()=>{
      const response = await fetch(APIURL)
      const data = await response.json()
      setItems(data)
    }
    fetchData()
  },[])

  const completed=items.filter((item)=>item.checked).length
  const total=items.length
  const percertage=total ? Math.round((completed/total)*100):0

  function addItem(newItem){
    if (!newItem.trim()) return
    const id = items.length ? Math.max(...items.map((item) => Number(item.id)))+1 : 1
    const addNewItem ={id,checked: false, desc: newItem.trim()}
    const listitems =[...items, addNewItem]
    setItems(listitems)
    localStorage.setItem("svdtodo", JSON.stringify(listitems))
  }

  function handleCheck(id){
    const listitems =items.map((item) =>item.id === id ? {...item, checked: !item.checked } : item )
    setItems(listitems)
    localStorage.setItem("svdtodo", JSON.stringify(listitems))
  }

  function handleDelete(id){
    const listitems =items.filter((item) =>item.id !== id)
    setItems(listitems)
    localStorage.setItem("svdtodo",JSON.stringify(listitems))
  }

  function removeItems(){
    const listitems = []
    setItems(listitems)
    localStorage.setItem("svdtodo", JSON.stringify(listitems))
  }

  function handleSubmit(e) {
    e.preventDefault()
    addItem(newItem)
    setNewItem("")
  }

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.desc .toLowerCase() .includes(search.toLowerCase())
    const matchesFilter = filter === "all" || (filter === "done" && item.checked) || (filter === "todo" && !item.checked);
    return matchesSearch && matchesFilter
  })
  return (
  <div className="app">
    <div className="todo">
      <Header user={user} removeItems={removeItems} />
      <Footer
      handleSubmit={handleSubmit}
      newItem={newItem}
      setNewItem={setNewItem}
      />
      <h2 className="list-title">TodoList</h2>
      <div className="filter-section">
        <button
        className={filter === "all" ? "selected" : ""}
        onClick={() => setFilter("all")}>
          All
        </button>
        <button
          className={filter === "done" ? "selected" : ""}
          onClick={() => setFilter("done")}>
          Done
        </button>
        <button
            className={filter === "todo" ? "selected" : ""}
            onClick={() => setFilter("todo")}>
              Todo
        </button>
      </div>
      <div className="p-section">
        <div className="p-info">
          <span>Task Completed</span>
          <span>{percertage}%</span>
        </div>
      </div>
      <Search search={search} setSearch={setSearch} />
      <Main
      items={filteredItems}
      handleCheck={handleCheck}
      handleDelete={handleDelete}/>
      </div>
    </div>
  )
}
export default App