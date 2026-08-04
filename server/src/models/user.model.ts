import mongoose , {Schema , Document} from "mongoose"
import jwt from "jsonwebtoken"

interface IUser extends Document {
    fullName: string;
    email: string;
    password: string;

  generateAccessToken(): string;
  generateRefreshToken(): string;
}

const userSchema = new Schema<IUser>({
    fullName: {
        type: String,
        required: [true, "Full name is required"],
        trim: true,
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: [true, "Email must be unique"],
        trim: true,
    },
    password: {
        type: String,
        required: [true, "Password is required"],
    }
}, {timestamps: true});

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
      {
        id: this._id,
        email: this.email,
        fullName: this.fullName,
      },
      // because the non-null assertion (!) is cleaner when you know the variable exists.
      process.env.ACCESS_TOKEN_SECRET !, 
      {
        expiresIn: "15m",
      }
    );
  };

  userSchema.methods.generateRefreshToken = function () {
    return jwt.sign({
        id: this._id
    }, process.env.REFRESH_TOKEN_SECRET as string , 
{
    expiresIn: "7d"
})
  }
  

const User = mongoose.model<IUser>("User", userSchema);

export default User;
