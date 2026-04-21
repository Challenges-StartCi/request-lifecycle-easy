import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';

@Injectable()
/**
 * PIPE: Chốt chặn dữ liệu (Validation & Transformation)
 * - Nhiệm vụ: Kiểm tra tính hợp lệ của dữ liệu đầu vào (params, body, query).
 * - Biến đổi dữ liệu (ví dụ: từ string sang number).
 * - Chạy ngay trước khi vào Controller.
 */
export class ParsePositiveIntPipe implements PipeTransform<string, number> {
  transform(value: string, metadata: ArgumentMetadata): number {
    // Ép kiểu dữ liệu đầu vào (chuỗi) sang số nguyên
    const val = parseInt(value, 10);
    
    // Kiểm tra: Nếu không phải là số (NaN) hoặc số <= 0
    if (isNaN(val) || val <= 0) {
      // Ném lỗi 400 Bad Request nếu validation thất bại
      throw new BadRequestException('Validation failed (positive integer expected)');
    }
    
    // Nếu OK, trả về giá trị đã chuyển đổi để Controller sử dụng
    return val;
  }
}
