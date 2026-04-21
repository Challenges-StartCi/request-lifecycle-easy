import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

@Module({
  imports: [TasksModule],
  controllers: [AppController],
  providers: [
    AppService,
    // Đăng ký Interceptor cấp TOÀN CỤC (Mọi api đều được bọc {data, timestamp})
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
    // Đăng ký Exception Filter cấp TOÀN CỤC (Mọi lỗi đều trả JSON chuẩn)
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // Đăng ký Middleware cấp TOÀN CỤC (*)
    // LoggerMiddleware sẽ chạy cho tất cả mọi request tới server.
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
