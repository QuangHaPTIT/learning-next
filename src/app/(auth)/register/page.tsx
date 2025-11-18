 
"use client"

import { useRouter } from "next/navigation"

const RegisterPage = () => {
  const router = useRouter()
  const handleNavigateLogin = () => {
    router.push("/login")
  }

  return (
    <>
      <div>Register Page</div>
      <button onClick={handleNavigateLogin}>Login</button>
    </>
  )
}
 
export default RegisterPage