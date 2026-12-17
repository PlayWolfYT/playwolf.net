import { type MigrateDownArgs, type MigrateUpArgs, sql } from "@payloadcms/db-postgres";

/**
 * Payload 3.90–3.97 security schema: forgot-password throttle timestamp on
 * users, plus `_objectkey` on every upload collection for client-upload
 * destination keys. Production applies schema only through committed
 * migrations (`prodMigrations`).
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "users" ADD COLUMN "reset_password_requested_at" timestamp(3) with time zone;
    ALTER TABLE "media" ADD COLUMN "_objectkey" varchar;
    ALTER TABLE "friend_images" ADD COLUMN "_objectkey" varchar;
    ALTER TABLE "character_images" ADD COLUMN "_objectkey" varchar;
    ALTER TABLE "project_images" ADD COLUMN "_objectkey" varchar;
    ALTER TABLE "site_images" ADD COLUMN "_objectkey" varchar;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "users" DROP COLUMN "reset_password_requested_at";
    ALTER TABLE "media" DROP COLUMN "_objectkey";
    ALTER TABLE "friend_images" DROP COLUMN "_objectkey";
    ALTER TABLE "character_images" DROP COLUMN "_objectkey";
    ALTER TABLE "project_images" DROP COLUMN "_objectkey";
    ALTER TABLE "site_images" DROP COLUMN "_objectkey";
  `);
}
