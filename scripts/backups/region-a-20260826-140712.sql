--
-- PostgreSQL database dump
--

\restrict aXdfnv6u6j323DcTwcWrlxMiJMMLgoe6kBtyw8Ossk0fiYYQw4howYwIicPuo5b

-- Dumped from database version 17.11
-- Dumped by pg_dump version 17.11

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: disaster_recovery_test; Type: TABLE; Schema: public; Owner: druser
--

CREATE TABLE public.disaster_recovery_test (
    id integer NOT NULL,
    message text NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.disaster_recovery_test OWNER TO druser;

--
-- Name: disaster_recovery_test_id_seq; Type: SEQUENCE; Schema: public; Owner: druser
--

CREATE SEQUENCE public.disaster_recovery_test_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.disaster_recovery_test_id_seq OWNER TO druser;

--
-- Name: disaster_recovery_test_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: druser
--

ALTER SEQUENCE public.disaster_recovery_test_id_seq OWNED BY public.disaster_recovery_test.id;


--
-- Name: disaster_recovery_test id; Type: DEFAULT; Schema: public; Owner: druser
--

ALTER TABLE ONLY public.disaster_recovery_test ALTER COLUMN id SET DEFAULT nextval('public.disaster_recovery_test_id_seq'::regclass);


--
-- Data for Name: disaster_recovery_test; Type: TABLE DATA; Schema: public; Owner: druser
--

COPY public.disaster_recovery_test (id, message, created_at) FROM stdin;
1	Region A database initialized	2026-08-26 14:00:10.182403
2	DR replication test	2026-08-26 14:07:09.264567
\.


--
-- Name: disaster_recovery_test_id_seq; Type: SEQUENCE SET; Schema: public; Owner: druser
--

SELECT pg_catalog.setval('public.disaster_recovery_test_id_seq', 2, true);


--
-- Name: disaster_recovery_test disaster_recovery_test_pkey; Type: CONSTRAINT; Schema: public; Owner: druser
--

ALTER TABLE ONLY public.disaster_recovery_test
    ADD CONSTRAINT disaster_recovery_test_pkey PRIMARY KEY (id);


--
-- PostgreSQL database dump complete
--

\unrestrict aXdfnv6u6j323DcTwcWrlxMiJMMLgoe6kBtyw8Ossk0fiYYQw4howYwIicPuo5b

