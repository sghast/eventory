import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    passwordHash: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'guest'],
        default: 'guest'
    },
    alias: {
        type: String,
        required: true,
        trim: true
    },
    isActive: {
        type: Boolean,
        default: false
    },
    activationTokenHash: {
        type: String,
        default: null
    },
    activationTokenExpires: {
        type: Date,
        default: null
    },
    tokenVersion: {
        type: Number,
        default: 0
    },
}, {
    timestamps: true
})

const User = mongoose.model('User', userSchema)

export default User
