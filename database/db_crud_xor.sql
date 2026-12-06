--
-- PostgreSQL database dump
--

\restrict fxs64LHeyLE6WSCIZjnMRpBwcb6WiQDmegAaNN18UeZFGgSudGlGL3CYT0CQju4

-- Dumped from database version 19.0
-- Dumped by pg_dump version 19.0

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
-- Name: mahasiswa; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.mahasiswa (
    id integer NOT NULL,
    nim text NOT NULL,
    nama text NOT NULL,
    jurusan text NOT NULL
);


--
-- Name: mahasiswa_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.mahasiswa ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.mahasiswa_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Data for Name: mahasiswa; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.mahasiswa (id, nim, nama, jurusan) FROM stdin;
2	59554b0202035b54	2a0b1d58126319040d505f52	220b1f5e405e0a11105a53
3	59554b0202035b57	29101d5812600a0b0d5e415c	380c0a45575e4b2c17575d4106040a58
4	59554b0202035b56	280c0d43531327000a45534102	260417505856060017
5	59554b0202035b50	2e0e161161521b100d4353	380c0a45575e4b2c17575d4106040a58
6	59554b0202035a55	210c11505c1338041f58464102	380c0a45575e4b2c17575d4106040a58
\.


--
-- Name: mahasiswa_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.mahasiswa_id_seq', 6, true);


--
-- Name: mahasiswa mahasiswa_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.mahasiswa
    ADD CONSTRAINT mahasiswa_pkey PRIMARY KEY (id);


--
-- PostgreSQL database dump complete
--

\unrestrict fxs64LHeyLE6WSCIZjnMRpBwcb6WiQDmegAaNN18UeZFGgSudGlGL3CYT0CQju4

