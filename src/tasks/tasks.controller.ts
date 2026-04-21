import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { Task } from './tasks.service';
import { RoleGuard } from '../common/guards/role.guard';
import { ParsePositiveIntPipe } from '../common/pipes/parse-positive-int.pipe';

@Controller('tasks')
/**
 * CONTROLLER: Nơi định nghĩa các Endpoint (API)
 * - Nhiệm vụ: Tiếp nhận request, gọi Service xử lý và trả về kết quả.
 */
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  // Endpoint này không có Guard, nên ai cũng có thể gọi được
  findAll(): Task[] {
    return this.tasksService.findAll();
  }

  @Get(':id')
  // @UseGuards(RoleGuard): Yêu cầu request này phải đi qua Guard trước khi vào hàm findById
  @UseGuards(RoleGuard)
  // ParsePositiveIntPipe: Kiểm tra id gửi lên có phải là số nguyên dương hay không
  findById(@Param('id', ParsePositiveIntPipe) id: number): Task {
    // Nếu đi tới được đây, nghĩa là Guard và Pipe đều đã OK
    return this.tasksService.findById(id);
  }
}
