import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
/**
 * MIDDLEWARE: Chốt chặn đầu tiên của Request
 * - Nhiệm vụ: Chạy ngay khi request tới server, trước khi vào Guard/Controller.
 * - Thường dùng cho: Logging, phân tích header, kiểm tra cors...
 */
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // In ra Method và URL của request để dễ dàng debug
    console.log(`[LOG] ${req.method} ${req.originalUrl}`);
    
    // RẤT QUAN TRỌNG: Phải gọi next() để request tiếp tục đi vào các tầng bên trong.
    // Nếu không có next(), request sẽ bị treo mãi mãi.
    next();
  }
}
