import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaService } from 'src/prisma.service';
import { JwtModule } from '../auth/jwt.module';
// '../auth/jwt.module';
@Module({
 providers: [UserService, PrismaService],
 controllers: [UserController],
 imports: [JwtModule], // <--- import JWT module here
})
export class UserModule {}


// npm install @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt



