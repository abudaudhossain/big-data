import mongoose from "mongoose";

const fields = {
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    identifier:{
        type: String,
        required: true,
        index: true,
    },
    token: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ['email_verification', 'password_reset'],
    },
    expiresAt: {
        type: Date,
        required: true,

    },

}

const options = {
    timestamps: true,
}
const VerificationTokenSchema = new mongoose.Schema(fields, options);

export default mongoose.model("VerificationToken", VerificationTokenSchema);
