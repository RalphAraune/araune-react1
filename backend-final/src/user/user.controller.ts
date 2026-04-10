import {
 Controller,
 Get,
 Post,
 Body,
 UnauthorizedException,
 UseGuards,
 Request,
} from '@nestjs/common';
import { UserService } from './user.service';

import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { User, Role } from 'generated/prisma/client';


@Controller('users')
export class UserController {
 constructor(private userService: UserService) {}


 // GET /users
 @Get()
 @UseGuards(JwtAuthGuard) // protect this route
 getAllUsers(): Promise<User[]> {
   return this.userService.findAll();
 }


 // POST /users (Register)
 @Post()
 createUser(
   @Body()
   body: {
     name: string;
     email: string;
     password: string;
     role?: string;
   },
 ) {
   const roleEnum = body.role === 'admin' ? Role.admin : Role.user;
   return this.userService.create({
     ...body,
     role: roleEnum, // <-- pass the enum to service
   });
 }


 // POST /users/login
 @Post('login')
 async login(@Body() body: { email: string; password: string }) {
   // userService.login now returns { token, user }
   const data = await this.userService.login(body);


   if (!data) {
     throw new UnauthorizedException('Invalid credentials');
   }


   return data; // returns { token, user: { id, name, email, role } }
 }


 // GET /users/profile (example protected route)
 @UseGuards(JwtAuthGuard)
 @Get('profile')
 getProfile(@Request() req) {
   return req.user; // populated by JwtStrategy validate()
 }
}



