
import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';

import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { createHash, randomBytes } from 'crypto';

import {
  UsersService,
  UserProfile,
} from '../users/users.service';

import { PrismaService } from '../../database/prisma.service';

import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  // USER REGISTRATION
  async register(dto: RegisterDto): Promise<UserProfile> {
    const passwordHash = await argon2.hash(dto.password, {
      type: argon2.argon2id,
    });

    return this.usersService.create({
      email: dto.email,
      name: dto.name,
      passwordHash,
    });
  }

  // USER LOGIN
  async login(dto: LoginDto) {
    const user = await this.usersService.findForAuthentication(dto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (user.status !== 'ACTIVE') {
      throw new ForbiddenException('Your account is not active');
    }

    const passwordIsValid = await argon2.verify(
      user.passwordHash,
      dto.password,
    );

    if (!passwordIsValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
    });

    return {
      message: 'Login successful',
      accessToken,
      tokenType: 'Bearer',
    };
  }

  // REQUEST PASSWORD RESET
  async forgotPassword(dto: ForgotPasswordDto) {
    const email = dto.email.trim().toLowerCase();

    const user = await this.prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    const response = {
      message:
        'If an account exists with this email, password reset instructions will be sent.',
    };

    if (!user) {
      return response;
    }

    const resetToken = randomBytes(32).toString('hex');

    const tokenHash = createHash('sha256')
      .update(resetToken)
      .digest('hex');

    const now = new Date();
    const expiresAt = new Date(now.getTime() + 15 * 60 * 1000);

    await this.prisma.passwordResetToken.updateMany({
      where: {
        userId: user.id,
        usedAt: null,
      },
      data: {
        usedAt: now,
      },
    });

    await this.prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt,
      },
    });

    // Local development testing only.
    if (process.env.NODE_ENV !== 'production') {
      return {
        ...response,
        developmentResetToken: resetToken,
      };
    }

    return response;
  }

  // RESET PASSWORD
  async resetPassword(dto: ResetPasswordDto) {
    const tokenHash = createHash('sha256')
      .update(dto.token)
      .digest('hex');

    const now = new Date();

    const resetRecord =
      await this.prisma.passwordResetToken.findUnique({
        where: { tokenHash },
        select: {
          id: true,
          userId: true,
          expiresAt: true,
          usedAt: true,
        },
      });

    if (
      !resetRecord ||
      resetRecord.usedAt ||
      resetRecord.expiresAt <= now
    ) {
      throw new BadRequestException(
        'Invalid or expired password reset token',
      );
    }

    const passwordHash = await argon2.hash(dto.newPassword, {
      type: argon2.argon2id,
    });

    await this.prisma.$transaction(async (transaction) => {
      const consumed =
        await transaction.passwordResetToken.updateMany({
          where: {
            id: resetRecord.id,
            usedAt: null,
            expiresAt: { gt: now },
          },
          data: {
            usedAt: now,
          },
        });

      if (consumed.count !== 1) {
        throw new BadRequestException(
          'Invalid or expired password reset token',
        );
      }

      await transaction.user.update({
        where: { id: resetRecord.userId },
        data: { passwordHash },
      });

      // Revoke all active refresh-token sessions.
      await transaction.refreshToken.updateMany({
        where: {
          userId: resetRecord.userId,
          revokedAt: null,
        },
        data: {
          revokedAt: now,
        },
      });
    });

    return {
      message: 'Password reset successful. Please log in again.',
    };
  }


  // CHANGE PASSWORD
  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        passwordHash: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const passwordIsValid = await argon2.verify(
      user.passwordHash,
      dto.currentPassword,
    );

    if (!passwordIsValid) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    const isSamePassword = await argon2.verify(
      user.passwordHash,
      dto.newPassword,
    );

    if (isSamePassword) {
      throw new BadRequestException(
        'New password must be different from your current password',
      );
    }

    const newPasswordHash = await argon2.hash(dto.newPassword, {
      type: argon2.argon2id,
    });

    const now = new Date();

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: userId },
        data: { passwordHash: newPasswordHash },
      }),
      this.prisma.refreshToken.updateMany({
        where: {
          userId,
          revokedAt: null,
        },
        data: {
          revokedAt: now,
        },
      }),
    ]);

    return {
      message: 'Password changed successfully. Please log in again.',
    };
  }

}
