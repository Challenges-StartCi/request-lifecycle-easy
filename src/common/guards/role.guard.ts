import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
/**
 * GUARD: Chốt chặn bảo mật (Auth)
 * - Nhiệm vụ: Kiểm tra quyền truy cập (Người dùng là ai? Có quyền gì?).
 * - Chạy SAU Middleware và TRƯỚC Pipe.
 */
export class RoleGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    
    // Lấy giá trị 'x-role' từ header của request
    const role = request.headers['x-role'];

    // Nếu là admin thì cho phép đi tiếp (trả về true)
    if (role === 'admin') {
      return true;
    }

    // Nếu không phải admin, ném ra ForbiddenException (Lỗi 403)
    // Hệ thống sẽ dừng xử lý tại đây và chuyển sang Exception Filter.
    throw new ForbiddenException('Forbidden resource. Missing or invalid user role.');
  }
}
