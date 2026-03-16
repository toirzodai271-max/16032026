import React, { useEffect, useState } from 'react'
import { TodoStore } from './todo'

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

const App = () => {
  
  const [openAdd, setOpenAdd] = useState(false)
  const [openInfo, setOpenInfo] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  const { data, getData, deleteData, addData } = TodoStore()
  const [name, setName] = useState("")
  const [img, setImg] = useState("")
  const [lorem, setLorem] = useState("")
  const [age, setAge] = useState("")

  useEffect(() => {
    getData()
  }, [])

  // Add
  const handleAdd = (e) => {
    e.preventDefault()
    addData({
      fullname: name,
      avatar: img,
      age: age,
      lorem: lorem
    })
    setName("")
    setImg("")
    setAge("")
    setLorem("")
    setOpenAdd(false)
  }

  
  const handleOpenInfo = (id) => {
    setSelectedId(id)
    setOpenInfo(true)
  }

  .
  const info = data.find((e) => e.id === selectedId)

  return (
    <div className="p-10">

      
      <div className='flex items-center gap-[30px] mb-6'>
        <Button variant="outlined" onClick={() => setOpenAdd(true)}>Add User</Button>
        <input type="search" placeholder="Search..." className='border rounded-[7px] p-[5px] w-[300px]' />
      </div>

      .
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)}>
        <DialogTitle>Add New User</DialogTitle>
        <DialogContent>
          <DialogContentText>
            <form onSubmit={handleAdd}>
              <div className="flex flex-col gap-3 mt-3">
                <input className="border p-2 rounded w-[250px]" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name..." />
                <input className="border p-2 rounded w-[250px]" value={img} onChange={(e) => setImg(e.target.value)} placeholder="Enter img URL" />
                <input className="border p-2 rounded w-[250px]" value={lorem} onChange={(e) => setLorem(e.target.value)} placeholder="Enter job" />
                <input className="border p-2 rounded w-[250px]" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Enter age" />
                <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 mt-2">Add</button>
              </div>
            </form>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Close</Button>
        </DialogActions>
      </Dialog>

     <Dialog
  open={openInfo}
  onClose={() => setOpenInfo(false)}
  fullScreen 
>
  <DialogTitle>User Info</DialogTitle>
  <DialogContent className="flex justify-center items-center">
    {info && (
      <div className="flex flex-col gap-2 w-full max-w-2xl p-4">
        <p><b>Name:</b> {info.fullname}</p>
        <p><b>Age:</b> {info.age}</p>
        <p><b>Job:</b> {info.lorem}</p>
        <img className="w-[80px] h-[80px] rounded-full mt-2" src={info.avatar} alt="" />
      </div>
    )}
  </DialogContent>
  <DialogActions>
    <Button onClick={() => setOpenInfo(false)}>Close</Button>
  </DialogActions>
</Dialog>



    .
      <h1 className="text-3xl font-bold text-center mb-6">Users Table</h1>
      <table className="w-[80%] m-auto border shadow-lg">
        <thead className="bg-gray-600 text-white">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">IMG</th>
            <th className="p-3">NAME</th>
            <th className="p-3">AGE</th>
            <th className="p-3">JOB</th>
            <th className="p-3">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {data.map((e) => (
            <tr key={e.id} className="text-center hover:bg-gray-100">
              <td className="p-3 border">{e.id}</td>
              <td className="p-3 border">
                <img className="w-[45px] h-[45px] rounded-full m-auto" src={e.avatar} alt="" />
              </td>
              <td className="p-3 border">{e.fullname}</td>
              <td className="p-3 border">{e.age}</td>
              <td className="p-3 border">{e.lorem}</td>
              <td className="p-3 border w-[300px]">
                <button className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700" onClick={() => deleteData(e.id)}>Delete</button>
                <button className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 ml-2">Edit</button>
                <button className="bg-amber-600 text-white px-4 py-1 rounded hover:bg-blue-700 ml-2" onClick={() => handleOpenInfo(e.id)}>Info</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}

export default App
