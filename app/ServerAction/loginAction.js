'use server'
import DBconnection from "../utilis/config/db"
import UserModel from "../utilis/models/user"
import bcrypt from 'bcryptjs'

export async function loginAction(loginDetails) {
  try {
    console.log("login server input details", loginDetails)

    if (!loginDetails || !loginDetails.email || !loginDetails.password) {
      throw new Error('Missing email or password')
    }

    await DBconnection()

    const { email, password } = loginDetails
    const user = await UserModel.findOne({ email })
    if (!user) {
      throw new Error('Invalid email or password')
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      throw new Error('Invalid email or password')
    }

    // return minimal safe user data as plain JS values
    return { success: true, user: { id: String(user._id), username: String(user.username), email: String(user.email), role: String(user.role) }, redirect: { destination: '/dashboard', permanent: false } }
  } catch (err) {
    // Log full error server-side so you can inspect the stack in the dev server console
    console.error('[loginAction] error:', err)
    // Re-throw to preserve behavior in your app — the server component will show an opaque message in production.
    throw err
  }
}