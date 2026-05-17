const Contact = require('../models/Contact');

// POST /api/contact - public
const submitContact = async (req, res) => {
  const { name, email, phone, subject, message, serviceType } = req.body;
  if (!name || !email || !phone || !subject || !message)
    return res.status(400).json({ success: false, message: 'Please fill all required fields' });

  const contact = await Contact.create({ name, email, phone, subject, message, serviceType });
  res.status(201).json({ success: true, message: 'Message sent successfully!', data: contact });
};

// GET /api/contact - admin
const getAllContacts = async (req, res) => {
  const { status } = req.query;
  const filter = status ? { status } : {};
  const contacts = await Contact.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, count: contacts.length, data: contacts });
};

// PUT /api/contact/:id - admin update status
const updateStatus = async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  if (!contact) return res.status(404).json({ success: false, message: 'Contact not found' });
  res.json({ success: true, data: contact });
};

// DELETE /api/contact/:id - admin
const deleteContact = async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) return res.status(404).json({ success: false, message: 'Contact not found' });
  await contact.deleteOne();
  res.json({ success: true, message: 'Contact deleted' });
};

module.exports = { submitContact, getAllContacts, updateStatus, deleteContact };
