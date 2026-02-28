const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const complaintsController = require('../controllers/complaintsController');
const { verifyToken, isAdmin } = require('../middleware/auth');

// Multer Storage Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Citizen: Submit Complaint
router.post('/submit', verifyToken, upload.single('image'), complaintsController.submitComplaint);

// Citizen: Get Own Complaints
router.get('/my-complaints', verifyToken, complaintsController.getMyComplaints);

// Admin: Get All Complaints
router.get('/all', verifyToken, isAdmin, complaintsController.getAllComplaints);

// Admin: Update Status
router.put('/update-status/:id', verifyToken, isAdmin, complaintsController.updateStatus);

// Admin: Get Stats
router.get('/stats', verifyToken, isAdmin, complaintsController.getStats);

// Admin: Get Analytics
router.get('/analytics', verifyToken, isAdmin, complaintsController.getAnalytics);

// Citizen/Admin: Update Complaint
router.put('/update/:id', verifyToken, upload.single('image'), complaintsController.updateComplaint);

// Admin: Delete Complaint
router.delete('/delete/:id', verifyToken, isAdmin, complaintsController.deleteComplaint);

module.exports = router;
