import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    phone: {
      type: String
    },
 user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    type: {
      type: String,
      required: true
    },
    balance: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

const Transaction = mongoose.model("Transaction", transactionSchema);
export default Transaction;