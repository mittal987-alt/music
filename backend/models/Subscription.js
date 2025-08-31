
import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  
  plan: { 
    type: String, 
    enum: ["free", "premium", "family", "student"], 
    default: "free" 
  },

  price: { type: Number, default: 0 }, // in USD or INR
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date }, // null for free plan

  paymentStatus: { 
    type: String, 
    enum: ["pending", "completed", "failed"], 
    default: "pending" 
  },

  autoRenew: { type: Boolean, default: false }
}, { timestamps: true });
const Subscription = mongoose.model("Subscription", subscriptionSchema);
export default Subscription;