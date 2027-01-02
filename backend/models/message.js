// ============================================================================
// MESSAGE MODEL (MongoDB Schema)
// Defines the structure and validation rules for contact form inquiries
// ============================================================================
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    // Sender's full name (minimum 2 characters)
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },

    // Sender's email address (stored in lowercase)
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    // Inquiry subject line (minimum 3 characters)
    subject: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },

    // Selected service category from Contact.jsx
    service: {
      type: String,
      enum: ['fullstack', 'react', 'tailwind', 'backend', 'other'],
      default: 'react',
    },

    // Detailed message body (minimum 10 characters)
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
    },

    // Tracks whether you have read the inquiry
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

module.exports = mongoose.model('Message', messageSchema);
