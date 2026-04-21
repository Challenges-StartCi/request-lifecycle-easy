import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import { Response } from 'express';

@Catch(HttpException)
/**
 * EXCEPTION FILTER: Chốt chặn xử lý Lỗi (Error Handling)
 * - Nhiệm vụ: Bắt mọi Exception (lỗi) xảy ra trong ứng dụng.
 * - Định dạng lại thông báo lỗi theo chuẩn JSON mong muốn.
 * - Đây là bước cuối cùng client nhận được nếu có bất kỳ lỗi nào xảy ra.
 */
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus(); // Lấy mã lỗi HTTP (400, 401, 404, 500...)
    const exceptionResponse = exception.getResponse();
    
    // Logic trích xuất thông báo lỗi từ Exception
    let message = exception.message;
    if (typeof exceptionResponse === 'object' && (exceptionResponse as any).message) {
      const msg = (exceptionResponse as any).message;
      if (Array.isArray(msg)) {
        message = msg.join(', '); // Nối các lỗi validation thành một chuỗi
      } else {
        message = msg;
      }
    }

    // Thủ công gửi response về cho client (vì filter đã chặn luồng mặc định)
    response.status(status).json({
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
