import React, { useState, useEffect } from 'react'
import useProjectStore from '../store/Project-store'
import { currentAdmin } from '../api/auth'
import LoadingToRedirect from './LoadingToRedirect'

const ProtectRouteAdmin = ({ element }) => {
  const [status, setStatus] = useState("loading")
  const token = useProjectStore((state) => state.token)

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        if (!token) {
          setStatus("fail")
          return
        }

        await currentAdmin(token)
        setStatus("success")
      } catch (err) {
        console.log("ADMIN ERROR:", err.response?.status)
        setStatus("fail")
      }
    }

    checkAdmin()
  }, [token])

  if (status === "loading") return <div>Loading...</div>
  if (status === "fail") return <LoadingToRedirect />

  return element
}

export default ProtectRouteAdmin