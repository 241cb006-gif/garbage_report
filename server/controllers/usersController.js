const db = require('../config/db');

exports.getAllUsers = async (req, res) => {
    try {
        const [users] = await db.execute('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, role } = req.body;
    try {
        await db.execute(
            'UPDATE users SET name = ?, role = ? WHERE id = ?',
            [name, role, id]
        );
        res.json({ message: 'User updated successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        // First check if the user has complaints - we might want to handle this with cascade or just block it
        const [complaints] = await db.execute('SELECT id FROM complaints WHERE user_id = ?', [id]);
        if (complaints.length > 0) {
            return res.status(400).json({ message: 'Cannot delete user with active complaints' });
        }

        await db.execute('DELETE FROM users WHERE id = ?', [id]);
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
