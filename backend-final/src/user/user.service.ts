import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { Role, User } from 'generated/prisma/client';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class UserService {
 constructor(
   private prisma: PrismaService,
   private jwtService: JwtService,
 ) {}


 // Get all users
 findAll(): Promise<User[]> {
   return this.prisma.user.findMany();
 }


 // Find a user by email
 findByEmail(email: string): Promise<User | null> {
   return this.prisma.user.findUnique({ where: { email } });
 }


 // Create/register a user
 async create(data: {
   name: string;
   email: string;
   password: string;
   role?: string;
 }): Promise<User> {
   const hashedPassword = await bcrypt.hash(data.password, 10);
   // Convert string to Role enum
   let roleEnum: Role;
   if (data.role === 'admin') {
     roleEnum = Role.admin;
   } else {
     roleEnum = Role.user; // default
   }
   return this.prisma.user.create({
     data: {
       name: data.name,
       email: data.email,
       password: hashedPassword,
       role: roleEnum, // <-- Use Prisma enum here
     },
   });
   // return this.prisma.user.create({ data });
 }


 async login(data: { email: string; password: string }) {
   const user = await this.prisma.user.findUnique({
     where: { email: data.email },
   });
   if (!user) throw new UnauthorizedException('Invalid credentials');


   const isPasswordValid = await bcrypt.compare(data.password, user.password);
   if (!isPasswordValid)
     throw new UnauthorizedException('Invalid credentials');


   // Generate JWT
   const token = this.jwtService.sign({
     sub: user.id,
     email: user.email,
     role: user.role,
   });


   return {
     token,
     user: {
       id: user.id,
       email: user.email,
       name: user.name,
       role: user.role,
     },
   };
 }
}



