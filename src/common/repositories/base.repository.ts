import {
  and,
  asc,
  desc,
  eq,
  inArray,
  InferInsertModel,
  InferSelectModel,
} from "drizzle-orm";
import { AnyPgTable } from "drizzle-orm/pg-core";
import { DatabaseService } from "../../database/db";

type SortDirection = "asc" | "desc";

export type RepositoryFilters<TTable extends AnyPgTable> = Partial<
  InferSelectModel<TTable>
>;

export interface RepositoryFindOptions<TTable extends AnyPgTable> {
  limit?: number;
  offset?: number;
  sort?: Array<{
    by: keyof InferSelectModel<TTable>;
    direction?: SortDirection;
  }>;
}

export abstract class BaseRepository<TTable extends AnyPgTable> {
  protected constructor(
    protected readonly databaseService: DatabaseService,
    protected readonly table: TTable,
    protected readonly idColumn: keyof InferSelectModel<TTable> &
      string = "id" as keyof InferSelectModel<TTable> & string,
  ) {}

  async create(
    values: InferInsertModel<TTable>,
  ): Promise<InferSelectModel<TTable>> {
    const db: any = this.databaseService.getDatabase();
    const table = this.table as any;
    const [created] = await db
      .insert(table)
      .values(values as any)
      .returning();
    return created as InferSelectModel<TTable>;
  }

  async bulkCreate(
    values: InferInsertModel<TTable>[],
  ): Promise<InferSelectModel<TTable>[]> {
    if (!values.length) return [];
    const db: any = this.databaseService.getDatabase();
    const table = this.table as any;
    const created = await db
      .insert(table)
      .values(values as any)
      .returning();
    return created as InferSelectModel<TTable>[];
  }

  async findById(id: number): Promise<InferSelectModel<TTable> | null> {
    const db: any = this.databaseService.getDatabase();
    const table = this.table as any;
    const tableRef = this.table as Record<string, unknown>;
    const [entity] = await db
      .select()
      .from(table)
      .where(eq(tableRef[this.idColumn] as any, id))
      .limit(1);

    return (entity as InferSelectModel<TTable> | undefined) ?? null;
  }

  async findOne(
    filters: RepositoryFilters<TTable> = {},
    options: RepositoryFindOptions<TTable> = {},
  ): Promise<InferSelectModel<TTable> | null> {
    const entities = await this.find(filters, { ...options, limit: 1 });
    return entities[0] ?? null;
  }

  async find(
    filters: RepositoryFilters<TTable> = {},
    options: RepositoryFindOptions<TTable> = {},
  ): Promise<InferSelectModel<TTable>[]> {
    const db: any = this.databaseService.getDatabase();
    const table = this.table as any;
    const conditions = this.buildFilters(filters);

    let query: any = db.select().from(table);

    if (conditions.length) query = query.where(and(...conditions));

    if (options.sort?.length)
      for (const sort of options.sort) {
        const tableRef = this.table as Record<string, unknown>;
        const column = tableRef[sort.by as string] as any;
        query = query.orderBy(
          sort.direction === "desc" ? desc(column) : asc(column),
        );
      }

    if (options.limit != null) query = query.limit(options.limit);
    if (options.offset != null) query = query.offset(options.offset);

    const rows = await query;
    return rows as InferSelectModel<TTable>[];
  }

  async editById(
    id: number,
    values: Partial<InferInsertModel<TTable>>,
  ): Promise<InferSelectModel<TTable> | null> {
    const db: any = this.databaseService.getDatabase();
    const table = this.table as any;
    const tableRef = this.table as Record<string, unknown>;

    const updatedRows = await db
      .update(table)
      .set(values as any)
      .where(eq(tableRef[this.idColumn] as any, id))
      .returning();
    const [updated] = updatedRows as any[];

    return (updated as InferSelectModel<TTable> | undefined) ?? null;
  }

  async bulkEdit(
    filters: RepositoryFilters<TTable>,
    values: Partial<InferInsertModel<TTable>>,
  ): Promise<InferSelectModel<TTable>[]> {
    if (!Object.keys(filters).length) throw new Error("No filters supplied");

    const db: any = this.databaseService.getDatabase();
    const table = this.table as any;
    const conditions = this.buildFilters(filters);

    if (!conditions.length) throw new Error("No valid filters supplied");

    const updated = await db
      .update(table)
      .set(values as any)
      .where(and(...conditions))
      .returning();

    return updated as InferSelectModel<TTable>[];
  }

  async deleteById(id: number): Promise<number> {
    const db: any = this.databaseService.getDatabase();
    const table = this.table as any;
    const tableRef = this.table as Record<string, unknown>;

    const deleted = await db
      .delete(table)
      .where(eq(tableRef[this.idColumn] as any, id))
      .returning({ id: tableRef[this.idColumn] as any });

    return deleted.length;
  }

  async deleteByIds(ids: number[]): Promise<number> {
    if (!ids.length) return 0;

    const db: any = this.databaseService.getDatabase();
    const table = this.table as any;
    const tableRef = this.table as Record<string, unknown>;

    const deleted = await db
      .delete(table)
      .where(inArray(tableRef[this.idColumn] as any, ids))
      .returning({ id: tableRef[this.idColumn] as any });

    return deleted.length;
  }

  async count(filters: RepositoryFilters<TTable> = {}): Promise<number> {
    const db: any = this.databaseService.getDatabase();
    const table = this.table as any;
    const conditions = this.buildFilters(filters);

    let query: any = db.select().from(table);
    if (conditions.length) query = query.where(and(...conditions));

    const rows = await query;
    return rows.length;
  }

  protected buildFilters(filters: RepositoryFilters<TTable>) {
    const tableRef = this.table as Record<string, unknown>;
    const conditions: any[] = [];

    for (const [field, value] of Object.entries(filters)) {
      if (value == null) continue;

      const column = tableRef[field];
      if (!column) continue;

      if (Array.isArray(value)) conditions.push(inArray(column as any, value));
      else conditions.push(eq(column as any, value));
    }

    return conditions;
  }
}
