import { Controller, Get, Param, Query, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

// @Controller()
// export class AppController {
//   constructor(private readonly appService: AppService) {}

//   @Get()
//   getHello(): string {
//     return this.appService.getHello();
//   }
// }

// ------------------------------------------- Creating Get Api ---------------------------------------------------------

// @Controller()
// export class AppController {
//   // constructor(private readonly appService: AppService) {}

//   @Get()
//   getHello(): string {
//     return "Hello World! 🙌";
//   }

//   @Get('home')
//   getHome(): string {
//     return "Welcome to the Home Page! 🏠";
//   }

//   @Get('about')
//   getAbout():string{
//     return "This is the About Page! ℹ️";
//   }

// }

// ------------------------------------------- Adding Params and Query Params ---------------------------------------------------------

// @Controller('users')
// export class AppController {
//   @Get(':userId/posts/:postId')
//   getPost(
//     @Param('userId') userId: string,
//     @Param('postId') postId: string,
//     @Query('name') name: string,
//   ) {
//     return `User ${userId} Post ${postId} and searching for ${name}`;
//   }
// }

// ------------------------------------------- Creating Post Api ---------------------------------------------------------

@Controller('user')
export class AppController {
  @Post('register')
  createUser(
    @Body()
    body: {
      name: string;
      age: number;
      email: string;
      password: string;
    },
  ) {

if(!body.name || !body.email || !body.age || !body.password){
  return 'All fields are required!'
}

    if (body.password.length < 8) {
      return 'Password must be at least 8 characters'
    }

    return body;
  }
}
