import { Injectable, NotFoundException } from "@nestjs/common";
import { ClientEntity } from "../types/client-entity.type";
import { ClientRepository } from "../repositories/client.repository";

@Injectable()
export class ClientService {
  constructor(private readonly clientRepository: ClientRepository) {}

  async getById(id: number): Promise<ClientEntity> {
    const client = await this.clientRepository.findById(id);

    if (!client) throw new NotFoundException(`Client with id ${id} not found`);

    return client;
  }
}
