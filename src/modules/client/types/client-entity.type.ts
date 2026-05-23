import { InferSelectModel } from "drizzle-orm";
import { clients } from "../../../database/schema";

export type ClientEntity = InferSelectModel<typeof clients>;
