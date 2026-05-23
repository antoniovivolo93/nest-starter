import { Controller, Get, Param, ParseIntPipe } from "@nestjs/common";
import { ClientService } from "../services/client.service";

@Controller("client")
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Get(":id")
  getById(@Param("id", ParseIntPipe) id: number) {
    return this.clientService.getById(id);
  }
}
