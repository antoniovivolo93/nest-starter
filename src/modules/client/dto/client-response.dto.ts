export class ClientResponseDto {
  id: number;
  name: string;
  config: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}
