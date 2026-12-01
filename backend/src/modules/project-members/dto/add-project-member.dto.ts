import {
  IsNotEmpty,
  IsUUID,
} from 'class-validator';

export class AddProjectMemberDto {
  @IsUUID()
  @IsNotEmpty()
  membershipId: string;
}
