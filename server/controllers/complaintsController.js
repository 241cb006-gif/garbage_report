const db = require('../config/db');

exports.submitComplaint = async (req, res) => {
    const { description, location, department } = req.body;
    const image_path = req.file ? `/uploads/${req.file.filename}` : null;
    const user_id = req.user.id;

    try {
        await db.execute(
            'INSERT INTO complaints (user_id, description, image_path, location, department, status) VALUES (?, ?, ?, ?, ?, ?)',
            [user_id, description, image_path, location, department || 'Sanitation', 'Pending']
        );
        res.status(201).json({ message: 'Complaint submitted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getMyComplaints = async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM complaints WHERE user_id = ? ORDER BY created_at DESC',
            [req.user.id]
        );
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAllComplaints = async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT c.*, u.name as citizen_name FROM complaints c JOIN users u ON c.user_id = u.id ORDER BY created_at DESC'
        );
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateStatus = async (req, res) => {
    const { status } = req.body;
    try {
        await db.execute('UPDATE complaints SET status = ? WHERE id = ?', [status, req.params.id]);
        res.json({ message: 'Status updated successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateComplaint = async (req, res) => {
    const { id } = req.params;
    const { description, location, department, status } = req.body;
    const user_id = req.user.id;
    const user_role = req.user.role;

    try {
        // Find existing complaint
        const [complaints] = await db.execute('SELECT * FROM complaints WHERE id = ?', [id]);
        if (complaints.length === 0) return res.status(404).json({ message: 'Complaint not found' });

        const complaint = complaints[0];

        // Check ownership if not admin
        if (user_role !== 'admin' && complaint.user_id !== user_id) {
            return res.status(403).json({ message: 'Unauthorized to update this complaint' });
        }

        let image_path = complaint.image_path;
        if (req.file) {
            image_path = `/uploads/${req.file.filename}`;
        }

        // Admin can update status, description, location, department
        // User can update description, location, department
        const updatedStatus = user_role === 'admin' ? (status || complaint.status) : complaint.status;

        await db.execute(
            'UPDATE complaints SET description = ?, location = ?, department = ?, status = ?, image_path = ? WHERE id = ?',
            [description || complaint.description, location || complaint.location, department || complaint.department, updatedStatus, image_path, id]
        );

        res.json({ message: 'Complaint updated successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteComplaint = async (req, res) => {
    const { id } = req.params;
    try {
        await db.execute('DELETE FROM complaints WHERE id = ?', [id]);
        res.json({ message: 'Complaint deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getStats = async (req, res) => {
    try {
        const [[{ total }]] = await db.execute('SELECT COUNT(*) as total FROM complaints');
        const [[{ pending }]] = await db.execute('SELECT COUNT(*) as pending FROM complaints WHERE status = "Pending"');
        const [[{ inProgress }]] = await db.execute('SELECT COUNT(*) as inProgress FROM complaints WHERE status = "In Progress"');
        const [[{ resolved }]] = await db.execute('SELECT COUNT(*) as resolved FROM complaints WHERE status = "Resolved"');
        res.json({ total, pending, inProgress, resolved });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAnalytics = async (req, res) => {
    try {
        const [monthly] = await db.execute(`
            SELECT MONTHNAME(created_at) as month, 
            COUNT(*) as reported,
            SUM(CASE WHEN status = 'Resolved' THEN 1 ELSE 0 END) as resolved,
            SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending
            FROM complaints 
            GROUP BY MONTH(created_at), MONTHNAME(created_at)
            ORDER BY MONTH(created_at) ASC
        `);

        // Dynamic department data from DB
        const [deptData] = await db.execute(`
            SELECT department as name, COUNT(*) as count 
            FROM complaints 
            GROUP BY department
        `);

        // If no complaints yet, return defaults
        const departments = deptData.length > 0 ? deptData.map(d => ({ name: d.name, value: d.count })) : [
            { name: 'Sanitation', value: 0 },
            { name: 'Environment', value: 0 },
            { name: 'Public Health', value: 0 }
        ];

        res.json({ monthly, departments });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
