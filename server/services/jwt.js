import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const saltRounds = process.env.SALT_ROUDS;
const algo = process.env.ALGO;
const isProduction = process.env.NODE_ENV === 'production';
const expires = process.env.JWT_EXPIRES_IN || '7d';

export const signToken = (user) => {
    const payload = {
        id: user.id,
        role: user.role,
    }
    const detail = {
        algorithm: algo,
        expiresIn: expires,
    }
    return jwt.sign(payload, process.env.JWT_SECRET, detail);
}

export const setAuthCookie = (res, token) => {
    res.cookie('token', token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: 'lax',
        maxAge: 2 * 60 * 60 * 1000, // 2 days
    })
}
