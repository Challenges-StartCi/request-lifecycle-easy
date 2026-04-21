import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
/**
 * INTERCEPTOR: Chốt chặn xử lý kết quả (Response Mapping)
 * - Nhiệm vụ: Can thiệp vào kết quả TRƯỚC KHI gửi về client(sau controller).
 * - Thường dùng: Thêm timestamp, bọc data vào một object chung, log thời gian xử lý.
 * - Chỉ chạy khi Controller xử lý THÀNH CÔNG.
 */
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // next.handle() gọi Controller xử lý.
    // .pipe(map(...)) chính là bước "bọc" kết quả sau khi Controller trả về.
    return next.handle().pipe(
      map(data => ({
        data, // Đây là kết quả gốc từ Controller
        timestamp: new Date().toISOString(), // Thêm thông tin thời gian trả về
      })),
    );
  }
}
