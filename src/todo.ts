import axios from "axios"
import { create } from "zustand"

const api = "https://69416905686bc3ca8166e094.mockapi.io/users1"

export const TodoStore = create((set, get) => ({
  data: [],

  getData: async () => {
    try {
      const { data } = await axios.get(api)
      set({ data })
    } catch (error) {
      console.error(error)
    }
  },

  deleteData: async (id) => {
    try {
      await axios.delete(`${api}/${id}`)
      get().getData()
    } catch (error) {
      console.log(error)
    }
  },  

  addData: async (obj) => {
    try {
      await axios.post(api, obj)
      get().getData()
    } catch (error) {
      console.error(error)
    }
  }
}))
