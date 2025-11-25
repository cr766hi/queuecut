const uploadImage = (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

  const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.json({ url });
};

// Handle multiple images and return array of URLs
const uploadImages = (req, res) => {
  if (!req.files || req.files.length === 0) return res.status(400).json({ message: 'No files uploaded' });

  const urls = req.files.map((f) => `${req.protocol}://${req.get('host')}/uploads/${f.filename}`);
  res.json({ urls });
};

module.exports = { uploadImage, uploadImages };
