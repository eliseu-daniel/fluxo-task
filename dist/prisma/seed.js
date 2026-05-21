"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    const senhaHash = await bcrypt.hash('123456', 10);
    const adminSetor = await prisma.setor.create({
        data: { nome: 'Administrativo', descricao: 'Setor administrativo e financeiro' },
    });
    await prisma.setor.createMany({
        data: [
            { nome: 'Desenvolvimento', descricao: 'Setor de tecnologia e desenvolvimento' },
            { nome: 'Marketing', descricao: 'Setor de marketing e comunicação' },
            { nome: 'Design', descricao: 'Setor de design e UX' },
            { nome: 'Suporte', descricao: 'Setor de atendimento e suporte' },
        ],
    });
    await prisma.usuario.create({
        data: {
            nome: 'Administrador',
            email: 'admin@fluxotask.com',
            senha: senhaHash,
            tipo: client_1.TipoUsuario.gestor,
            cargo: 'Gestor Geral',
            setorId: adminSetor.id,
        },
    });
    await prisma.etiqueta.createMany({
        data: [
            { nome: 'urgente', cor: '#ef4444' },
            { nome: 'bug', cor: '#f97316' },
            { nome: 'melhoria', cor: '#3b82f6' },
            { nome: 'financeiro', cor: '#10b981' },
            { nome: 'marketing', cor: '#ec4899' },
            { nome: 'documentação', cor: '#8b5cf6' },
            { nome: 'suporte', cor: '#14b8a6' },
            { nome: 'backlog', cor: '#6b7280' },
        ],
    });
    console.log('Seed concluído com sucesso!');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map