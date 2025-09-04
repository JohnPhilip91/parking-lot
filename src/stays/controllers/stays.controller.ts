import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { StaysService } from '../services/stays.service';
import { RegisterStayDto } from '../dto/register-stay.dto';
import { CloseStayDto } from '../dto/close-stay.dto';
import { Stay } from '../entities/stay.entity';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';

@ApiTags('stays')
@Controller('stays')
export class StaysController {
  constructor(private readonly staysService: StaysService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new stay' })
  @ApiResponse({ status: 201, description: 'The stay has been successfully created.', type: Stay })
  @ApiBadRequestResponse({ description: 'Invalid input data.' })
  async register(@Body() registerStayDto: RegisterStayDto): Promise<Stay> {
    return await this.staysService.register(registerStayDto);
  }

  @Post('close')
  @ApiOperation({ summary: 'Close a stay' })
  @ApiResponse({ status: 200, description: 'The stay has been successfully closed.', type: Stay })
  @ApiBadRequestResponse({ description: 'Invalid input data.' })
  @ApiNotFoundResponse({ description: 'Stay not found.' })
  async close(@Body() closeStayDto: CloseStayDto): Promise<Stay> {
    return await this.staysService.close(closeStayDto);
  }

  @Get('calculate/:id')
  @ApiOperation({ summary: 'Calculate the current amount for an ongoing stay' })
  @ApiParam({ name: 'id', description: 'Stay ID' })
  @ApiResponse({ status: 200, description: 'Returns the calculated amount.', type: Number })
  @ApiNotFoundResponse({ description: 'Stay not found.' })
  async calculate(@Param('id') id: string): Promise<number> {
    return await this.staysService.calculate(id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all stays' })
  @ApiResponse({ status: 200, description: 'Returns all stays.', type: [Stay] })
  async findAll(): Promise<Stay[]> {
    return await this.staysService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a stay by id' })
  @ApiParam({ name: 'id', description: 'Stay ID' })
  @ApiResponse({ status: 200, description: 'Returns the stay.', type: Stay })
  @ApiNotFoundResponse({ description: 'Stay not found.' })
  async findOne(@Param('id') id: string): Promise<Stay> {
    return await this.staysService.findOne(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a stay' })
  @ApiParam({ name: 'id', description: 'Stay ID' })
  @ApiResponse({ status: 204, description: 'The stay has been successfully deleted.' })
  @ApiNotFoundResponse({ description: 'Stay not found.' })
  async remove(@Param('id') id: string): Promise<void> {
    await this.staysService.remove(id);
  }
}
