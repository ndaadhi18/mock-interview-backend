const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

const auth = (req, res, next) => {
    // Get token from header
    const token = req.header('Authorization');

    // Check if not token
    if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    // Verify token
    try {
        // Tokens are usually sent as 'Bearer TOKEN', so we split to get the actual token
        const actualToken = token.split(' ')[1];
        const decoded = jwt.verify(actualToken, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ msg: 'Token is not valid' });
    }
};

const authorize = (roles = []) => {
    if (typeof roles === 'string') {
        roles = [roles];
    }

    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(401).json({ msg: 'User role not found, authorization denied' });
        }

        if (roles.length && !roles.includes(req.user.role)) {
            return res.status(403).json({ msg: 'Forbidden: You do not have the necessary permissions' });
        }

        next();
    };
};

module.exports = { auth, authorize };
