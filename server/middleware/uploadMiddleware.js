import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/");
  },
  filename(req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

function checkFileType(file, cb) {
  const filetypes = /pdf|doc|docx/;
  const extname = filetypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  const mimetypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  const validMime = mimetypes.includes(file.mimetype);

  if (extname && validMime) {
    return cb(null, true);
  } else {
    cb("Only PDF, DOC, DOCX files allowed");
  }
}

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter(req, file, cb) {
    checkFileType(file, cb);
  },
});

export default upload;