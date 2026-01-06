import prisma from './prisma';
import { SessionType, AttendanceStatus } from '@prisma/client';

export class AttendanceService {
    async createSession(data: { classId: string, type: SessionType, latitude?: number, longitude?: number, radius?: number }) {
        // Logic to generate unique code or QR secret
        const code = data.type === SessionType.CODE ? Math.random().toString(36).substring(2, 8).toUpperCase() : null;
        const qrSecret = data.type === SessionType.QR ? Math.random().toString(36) : null;

        return prisma.attendanceSession.create({
            data: {
                ...data,
                code,
                qrSecret
            }
        });
    }

    async checkIn(data: { sessionId: string, studentId: string, code?: string, latitude?: number, longitude?: number }) {
        const session = await prisma.attendanceSession.findUnique({ where: { id: data.sessionId } });
        if (!session) throw new Error('Session not found');
        if (!session.isActive) throw new Error('Session is closed');

        // Validate Code
        if (session.type === SessionType.CODE && session.code !== data.code) {
            throw new Error('Invalid attendance code');
        }

        // Validate Geo (Simple Haversine formula or simplified box)
        if (session.latitude && session.longitude && session.radius) {
            if (!data.latitude || !data.longitude) throw new Error('Location required');
            const dist = this.getDistanceFromLatLonInM(session.latitude, session.longitude, data.latitude, data.longitude);
            if (dist > session.radius) {
                throw new Error(`You are too far from the class (${dist.toFixed(0)}m > ${session.radius}m)`);
            }
        }

        // Record
        try {
            return await prisma.attendanceRecord.create({
                data: {
                    sessionId: data.sessionId,
                    studentId: data.studentId,
                    status: AttendanceStatus.PRESENT
                }
            });
        } catch (e) {
            throw new Error('Already checked in');
        }
    }

    // Haversine Formula
    private getDistanceFromLatLonInM(lat1: number, lon1: number, lat2: number, lon2: number) {
        const R = 6371e3; // metres
        const q1 = lat1 * Math.PI / 180;
        const q2 = lat2 * Math.PI / 180;
        const dq = (lat2 - lat1) * Math.PI / 180;
        const dl = (lon2 - lon1) * Math.PI / 180;

        const a = Math.sin(dq / 2) * Math.sin(dq / 2) +
            Math.cos(q1) * Math.cos(q2) *
            Math.sin(dl / 2) * Math.sin(dl / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;
    }

    async getSessionRecords(sessionId: string) {
        return prisma.attendanceRecord.findMany({ where: { sessionId } });
    }
}
