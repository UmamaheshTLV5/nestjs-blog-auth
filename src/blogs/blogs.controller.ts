import { Controller, Post, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Controller('blogs')
export class BlogsController {

  @UseGuards(AuthGuard('jwt'))
  @Post()
  createBlog(@Req() req: any) {
    return {
      message: 'Blog created successfully',
      user: req.user,
    };
  }
}
