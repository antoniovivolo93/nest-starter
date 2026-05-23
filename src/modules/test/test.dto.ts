import { IsNumber, IsString, IsDateString, IsIn } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class TestDto {
  @ApiProperty({ example: 1, description: "Unique ID" })
  @IsNumber()
  id: number;

  @ApiProperty({ example: "Hello", description: "Test message" })
  @IsString()
  message: string;

  @ApiProperty({
    example: "2024-05-17T12:00:00Z",
    description: "ISO timestamp",
  })
  @IsDateString()
  timestamp: Date;

  @ApiProperty({
    example: "success",
    enum: ["success", "error"],
    description: "Response status",
  })
  @IsIn(["success", "error"])
  status: string;
}
