import ContactMessage from '../models/ContactMessage.js';

export async function createContactMessage(req, res, next) {
  try {
    const savedMessage = await ContactMessage.create(req.body);

    return res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received.',
      data: {
        id: savedMessage._id,
        name: savedMessage.name,
        subject: savedMessage.subject,
        createdAt: savedMessage.createdAt,
      },
    });
  } catch (err) {
    return next(err);
  }
}
