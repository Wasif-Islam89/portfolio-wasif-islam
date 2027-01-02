// ============================================================================
// CONTACT ROUTES (/api/contact)
// Validates form input, saves inquiry to MongoDB, and sends Gmail alert
// ============================================================================
const express = require('express');
const nodemailer = require('nodemailer');
const Message = require('../models/message');

const router = express.Router();

// ============================================================================
// 1. SERVICE LABEL MAPPING
// Converts form select values into readable labels for email notifications
// ============================================================================
const SERVICE_LABELS = {
  fullstack: 'Full Stack (MERN) Application',
  react: 'React Web Application',
  tailwind: 'Responsive UI & Tailwind',
  backend: 'Node.js, Express & MongoDB API',
  other: 'Other / Consultation',
};

// ============================================================================
// 2. NODEMAILER TRANSPORTER
// Configures Gmail SMTP using EMAIL_USER and EMAIL_PASS from .env
// ============================================================================
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ============================================================================
// 3. POST /api/contact
// Receives contact form data from Contact.jsx
// ============================================================================
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, service, message } = req.body;

    // Step 1: Check that all required fields are present
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields.',
      });
    }

    // Step 2: Save the validated inquiry in MongoDB Atlas
    const newMessage = await Message.create({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      service: service || 'react',
      message: message.trim(),
    });

    // Step 3: Send an email notification to your Gmail inbox
    const serviceLabel = SERVICE_LABELS[service] || service;
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email.trim(),
      subject: `[Portfolio] ${subject.trim()} (${serviceLabel})`,
      html: `
        <h2>New Portfolio Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Service:</strong> ${serviceLabel}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    // Step 4: Return success response with saved document ID
    res.status(201).json({
      success: true,
      message: 'Message sent successfully!',
      id: newMessage._id,
    });
  } catch (error) {
    // Handle validation or server/email errors cleanly
    console.error('Contact API Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
});

module.exports = router;
