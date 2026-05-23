import { Injectable } from "@nestjs/common";
import { BaseRepository } from "../../../common/repositories/base.repository";
import { DatabaseService } from "../../../database/db";
import { clients } from "../../../database/schema";

@Injectable()
export class ClientRepository extends BaseRepository<typeof clients> {
  constructor(databaseService: DatabaseService) {
    super(databaseService, clients, "id");
  }
}
