import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, IUser } from "../models/User";

export interface AuthTokens {
  accessToken: string;
}

export interface AuthPayload {
  sub: string;
  email: string;
  role: IUser["role"];
}

export class AuthService {
  private jwtSecret: string;

  constructor(jwtSecret: string) {
    if (!jwtSecret) {
      throw new Error("JWT_SECRET must be provided");
    }
    this.jwtSecret = jwtSecret;
  }

  async register(name: string, email: string, password: string): Promise<IUser> {
    const existing = await User.findOne({ email }).exec();
    if (existing) {
      throw new Error("Email already registered");
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ name, email, passwordHash });
    await user.save();
    return user;
  }

  async login(email: string, password: string): Promise<{ user: IUser; tokens: AuthTokens }> {
    const user = await User.findOne({ email }).exec();
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      throw new Error("Invalid credentials");
    }

    const payload: AuthPayload = {
      sub: String(user._id),
      email: user.email,
      role: user.role,
    };
    const accessToken = jwt.sign(payload, this.jwtSecret, { expiresIn: "2h" });

    return { user, tokens: { accessToken } };
  }

  verifyToken(token: string): AuthPayload {
    const decoded = jwt.verify(token, this.jwtSecret) as AuthPayload;
    return decoded;
  }
}



