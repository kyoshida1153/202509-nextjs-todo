-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.
CREATE TABLE public.todo_status (
  id smallint GENERATED ALWAYS AS IDENTITY NOT NULL UNIQUE,
  label character varying NOT NULL DEFAULT '' :: character varying CHECK (char_length(label :: text) <= 30),
  CONSTRAINT todo_status_pkey PRIMARY KEY (id)
);

CREATE TABLE public.todos (
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  title character varying NOT NULL DEFAULT '' :: character varying CHECK (char_length(title :: text) <= 30),
  memo text DEFAULT '' :: text CHECK (char_length(memo) <= 100),
  status_id smallint NOT NULL DEFAULT '1' :: smallint,
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  CONSTRAINT todos_pkey PRIMARY KEY (id),
  CONSTRAINT todos_status_id_fkey FOREIGN KEY (status_id) REFERENCES public.todo_status(id)
);