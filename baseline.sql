-- CreateEnum
CREATE TYPE "posts_status_enum" AS ENUM ('draft', 'approved', 'scheduled', 'posted', 'failed');

-- CreateTable
CREATE TABLE "brand_details" (
    "id" SERIAL NOT NULL,
    "business_name" VARCHAR,
    "industry" VARCHAR,
    "audience" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" INTEGER,

    CONSTRAINT "PK_3954d743b712db3b3e39228c8df" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "company_details" (
    "id" SERIAL NOT NULL,
    "business_name" VARCHAR,
    "business_type" VARCHAR,
    "location" VARCHAR,
    "products" TEXT,
    "bestseller" VARCHAR,
    "target_customers" TEXT,
    "customer_problems" TEXT,
    "unique_value" TEXT,
    "story" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "details" VARCHAR,
    "userId" INTEGER,

    CONSTRAINT "PK_36b605d66617cf62e4b3a0161dc" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "general_settings" (
    "id" SERIAL NOT NULL,
    "post_interval" VARCHAR,
    "draft_quantity" VARCHAR,
    "time_slot" TIME(6),
    "smart_scheduling_opt" BOOLEAN,
    "notif_new_draft" BOOLEAN,
    "notif_new_post" BOOLEAN,
    "notif_failed_post" BOOLEAN,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" INTEGER,

    CONSTRAINT "PK_c3b79ecb7c2446f3ba18a07f8e4" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "images" (
    "id" SERIAL NOT NULL,
    "filename" VARCHAR(255) NOT NULL,
    "url" VARCHAR(255) NOT NULL,
    "lastGeneratedAt" TIMESTAMP(6),
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" INTEGER,

    CONSTRAINT "PK_1fe148074c6a1a91b63cb9ee3c9" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "posts" (
    "id" SERIAL NOT NULL,
    "content" TEXT NOT NULL,
    "image_url" TEXT,
    "status" "posts_status_enum" NOT NULL DEFAULT 'draft',
    "scheduled_at" TIMESTAMP(6),
    "posted_at" TIMESTAMP(6),
    "social_media_platform" VARCHAR,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" INTEGER,

    CONSTRAINT "PK_2829ac61eff60fcec60d7274b9e" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "preferences" (
    "id" SERIAL NOT NULL,
    "tone" VARCHAR,
    "length" VARCHAR,
    "content_focus" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" INTEGER,

    CONSTRAINT "PK_17f8855e4145192bbabd91a51be" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "social_media_platforms" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR NOT NULL,
    "display_name" VARCHAR,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PK_f327897747ead5a1a18ce5f04ab" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_social_media_accounts" (
    "id" SERIAL NOT NULL,
    "oauth_provider" VARCHAR NOT NULL,
    "oauth_access_token" TEXT NOT NULL,
    "oauth_refresh_token" VARCHAR,
    "oauth_token_expires_at" VARCHAR,
    "oauth_scope" VARCHAR,
    "account_identifier" VARCHAR,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" INTEGER,

    CONSTRAINT "PK_8ab0b91170c495a628f8d2223e6" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "email" VARCHAR,
    "username" VARCHAR,
    "login_method" VARCHAR,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UQ_984b56b324b9f4ac41c25ae55e0" ON "social_media_platforms"("name");

-- AddForeignKey
ALTER TABLE "brand_details" ADD CONSTRAINT "FK_15cdb71870305abc0e46e4b711a" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "company_details" ADD CONSTRAINT "FK_a65c24768034f146c63647a0b89" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "general_settings" ADD CONSTRAINT "FK_0408e7b771dfd25d5c9e769fa73" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "images" ADD CONSTRAINT "FK_96514329909c945f10974aff5f8" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "posts" ADD CONSTRAINT "FK_ae05faaa55c866130abef6e1fee" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "preferences" ADD CONSTRAINT "FK_eb2de5fbaa61832e982f53d9716" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_social_media_accounts" ADD CONSTRAINT "FK_91ef75591115163fb6e890fbc69" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

