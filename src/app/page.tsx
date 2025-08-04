"use client"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import axiosInstance from "./common/axiosInstance"

const App = () => {
    const router = useRouter()
    useEffect(()=> {
        const token = localStorage.getItem('user_token')
        console.log(token)
        axiosInstance.get('/api/user/profile').then(res=>router.replace('/dashboard')).catch(err=>router.replace('/login'))
    },[])

    return (
        <></>
    )
}

export default App