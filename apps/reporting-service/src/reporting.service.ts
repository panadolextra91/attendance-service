import prisma from './prisma';

export class ReportingService {
    async createReport(data: { title: string, type: string, data: any }) {
        return prisma.report.create({
            data: {
                title: data.title,
                type: data.type,
                data: JSON.stringify(data.data)
            }
        });
    }

    async getReports() {
        return prisma.report.findMany({
            orderBy: { generatedAt: 'desc' }
        });
    }

    async getReport(id: string) {
        return prisma.report.findUnique({ where: { id } });
    }
}
