
import {
  Body,
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Req,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import type { Request } from 'express';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
  };
}

@ApiTags('Companies')
@ApiBearerAuth()
@Controller({
  path: 'companies',
  version: '1',
})
@UseGuards(JwtAuthGuard)
export class CompaniesController {
  constructor(
    private readonly companiesService: CompaniesService,
  ) {}

  @Post()
  create(
    @Req() request: AuthenticatedRequest,
    @Body() dto: CreateCompanyDto,
  ) {
    return this.companiesService.create(
      request.user.userId,
      dto,
    );
  }

  @Get(':companyId')
  getCompany(
    @Req() request: AuthenticatedRequest,
    @Param('companyId', ParseUUIDPipe) companyId: string,
  ) {
    return this.companiesService.getCompany(
      request.user.userId,
      companyId,
    );
  }

  @Get()
getMyCompanies(
  @Req() request: AuthenticatedRequest,
) {
  return this.companiesService.getMyCompanies(
    request.user.userId,
  );
}

@Patch(':companyId')
updateCompany(
  @Req() request: AuthenticatedRequest,
  @Param('companyId', ParseUUIDPipe) companyId: string,
  @Body() dto: UpdateCompanyDto,
) {
  return this.companiesService.updateCompany(
    request.user.userId,
    companyId,
    dto,
  );
}

@Patch(':companyId/suspend')
suspendCompany(
  @Req() request: AuthenticatedRequest,
  @Param('companyId', ParseUUIDPipe) companyId: string,
) {
  return this.companiesService.suspendCompany(
    request.user.userId,
    companyId,
  );
}

@Patch(':companyId/activate')
activateCompany(
  @Req() request: AuthenticatedRequest,
  @Param('companyId', ParseUUIDPipe) companyId: string,
) {
  return this.companiesService.activateCompany(
    request.user.userId,
    companyId,
  );
}
}
