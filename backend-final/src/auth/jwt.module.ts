import { Module } from '@nestjs/common';
import { JwtModule as NestJwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';

@Module({
imports: [
NestJwtModule.register({
secret: 'YOUR_SECRET_KEY', // replace with process.env.JWT_SECRET
signOptions: { expiresIn: '1h' },
}),
],
providers: [JwtStrategy],
exports: [NestJwtModule],
})
export class JwtModule {}