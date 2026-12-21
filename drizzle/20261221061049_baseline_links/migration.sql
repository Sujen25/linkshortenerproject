CREATE TABLE "links" (
	"id" serial PRIMARY KEY,
	"code" text NOT NULL,
	"target_url" text NOT NULL,
	"user_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "links_code_unique" ON "links" ("code");--> statement-breakpoint
CREATE INDEX "links_user_id_idx" ON "links" ("user_id");