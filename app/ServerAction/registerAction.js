'use server'
import DBconnection from "../utilis/config/db"
import UserModel from "../utilis/models/user"
import bcrypt from 'bcryptjs'

export async function registerAction(registerDetails) {
  try {
    console.log("register server input details", registerDetails)

    if (!registerDetails || !registerDetails.email || !registerDetails.password || !registerDetails.username) {
      throw new Error('Missing username, email or password')
    }

    await DBconnection()

    const existingUser = await UserModel.findOne({ email: registerDetails.email })

    if (existingUser) {
      throw new Error("Email already taken")
    }

    const hashedPassword = await bcrypt.hash(registerDetails.password, 10);

    await UserModel.create({
      username: registerDetails.username,
      email: registerDetails.email,
      password: hashedPassword

    })

    return { success: true }
  } catch (err) {
    console.error('[registerAction] error:', err)
    throw err
  }
}