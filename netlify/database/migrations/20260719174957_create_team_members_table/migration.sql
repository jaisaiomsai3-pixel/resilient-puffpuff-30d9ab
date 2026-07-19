CREATE TABLE "team_members" (
	"id" serial PRIMARY KEY,
	"slug" text NOT NULL UNIQUE,
	"name" text NOT NULL,
	"role" text NOT NULL,
	"biography" text NOT NULL,
	"long_biography" text DEFAULT '' NOT NULL,
	"image_url" text DEFAULT '' NOT NULL,
	"image_key" text DEFAULT '' NOT NULL,
	"instagram" text DEFAULT '' NOT NULL,
	"linkedin" text DEFAULT '' NOT NULL,
	"email" text DEFAULT '' NOT NULL,
	"imdb" text DEFAULT '' NOT NULL,
	"wikipedia" text DEFAULT '' NOT NULL,
	"display_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

INSERT INTO "team_members" ("slug", "name", "role", "biography", "long_biography", "display_order") VALUES
('bharathi-ganesh', 'Bharathi Ganesh', 'Director', 'The creative leader of 5E Creation, shaping bold ideas into memorable cinematic experiences.', 'Bharathi Ganesh leads the creative vision of 5E Creation, guiding each production with a focus on compelling storytelling, visual precision, and meaningful audience connection. Official credits and biography links can be added by the administrator when verified.', 1),
('mowriya', 'Mowriya', 'Assistant Director (Backend)', 'Assists direction while supporting the backend production workflows that keep every project moving.', 'Mowriya supports the direction team across planning and execution, while coordinating the backend production workflows that turn creative decisions into organized, dependable delivery.', 2),
('shoban', 'Shoban', 'Backend Developer', 'Builds backend architecture, database integrations, server-side functionality, and high-performance web systems.', 'Shoban is responsible for the technical foundations behind 5E Creation’s digital experiences, including backend architecture, database integrations, server-side functionality, reliability, and website performance.', 3),
('pavithra', 'Pavithra', 'Backend Developer', 'Leads backend development, database management, and thoughtful application maintenance.', 'Pavithra develops and maintains dependable backend systems, manages application data, and helps ensure the technology behind each 5E Creation experience remains stable and ready to evolve.', 4);
