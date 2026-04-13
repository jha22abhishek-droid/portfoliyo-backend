const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection (UPDATED)
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/portfolioDB')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log(err));

// ================= SCHEMAS =================

// Project Schema
const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
});

const Project = mongoose.model('Project', projectSchema);

// Contact Schema
const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  }
});

const Contact = mongoose.model('Contact', contactSchema);

// ================= ROUTES =================

// Home Route
app.get('/', (req, res) => {
  res.send('Portfolio Backend Running');
});

// Get All Projects
app.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch projects' });
  }
});

// Add New Project
app.post('/projects', async (req, res) => {
  try {
    const newProject = new Project({
      title: req.body.title,
      description: req.body.description
    });

    await newProject.save();

    res.status(201).json({
      message: 'Project Added Successfully',
      project: newProject
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add project' });
  }
});

// Save Contact Form Data
app.post('/contact', async (req, res) => {
  try {
    const newContact = new Contact({
      name: req.body.name,
      email: req.body.email,
      message: req.body.message
    });

    await newContact.save();

    res.status(201).json({
      message: 'Message Sent Successfully',
      contact: newContact
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send message' });
  }
});

// Get All Contact Messages
app.get('/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch contacts' });
  }
});

// ================= SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});