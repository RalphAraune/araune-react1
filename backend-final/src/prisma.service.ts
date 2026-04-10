import {Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'

const adapter =new PrismaMariaDb({
    host: 'localhost',
    user: 'root',
    database: 'backend',
    connectionLimit: 5,
});

@Injectable()
export class PrismaService
    extends  PrismaClient
    implements OnModuleInit, OnModuleDestroy
{
    constructor(){
        super({adapter, log: ['query', 'warn', 'error']});
    }
    async onModuleInit() {
        await this.$connect();
        console.log('Prisma connected with MariaDb adapter')
    }

    async onModuleDestroy() {
        await this.$disconnect();
        console.log('Prisma disconnected')
    }
}