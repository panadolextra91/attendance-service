import prisma from './prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, Role } from '@prisma/client';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

export class AuthService {
    async register(data: any) {
        const { email, password, name, role } = data;

        // Check existing
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) {
            throw new Error('User already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // Default role to STUDENT if not provided or invalid
        const userRole = Object.values(Role).includes(role) ? role : Role.STUDENT;

        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                role: userRole,
            },
        });

        // Exclude password
        const { password: _, ...result } = user;
        return result;
    }

    async login(data: any) {
        const { email, password, deviceId } = data;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            throw new Error('Invalid credentials');
        }

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            throw new Error('Invalid credentials');
        }

        // Fraud Prevention: Device Fingerprint check (optional enforcement)
        // If user has a deviceId registered, check it. If not, register it.
        if (user.role === Role.STUDENT && deviceId) {
            if (user.deviceId && user.deviceId !== deviceId) {
                console.warn(`User ${user.id} attempting login from new device ${deviceId}. Registered: ${user.deviceId}`);
                // For now, allow but log. Strict mode would block.
            } else if (!user.deviceId) {
                await prisma.user.update({
                    where: { id: user.id },
                    data: { deviceId }
                });
            }
        }

        const token = jwt.sign(
            { userId: user.id, role: user.role, email: user.email },
            JWT_SECRET,
            { expiresIn: '1d' }
        );

        const { password: _, ...userProfile } = user;

        return { token, user: userProfile };
    }

    async validateToken(token: string) {
        try {
            return jwt.verify(token, JWT_SECRET);
        } catch (e) {
            throw new Error('Invalid token');
        }
    }

    async getProfile(userId: string) {
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) throw new Error('User not found');
        const { password: _, ...result } = user;
        return result;
    }
}
