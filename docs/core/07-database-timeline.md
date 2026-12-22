# 07. How databases evolved

*Level 0 · Module B: How the stack evolved · 1 hour*

You learned Oracle and MySQL. Today, PostgreSQL is the default for new projects, and AI apps added one more kind: the vector database. Dates are first public releases, to the year.

**Needs:** [06](06-backend-timeline.md) and your SQL. **Not covered:** indexing, replication, sharding, data warehouses.

```mermaid
timeline
  title Databases, 1970 to 2025
  1970 : Codd's relational model
  1979 : Oracle, first commercial SQL database
  1995 : MySQL
  1996 : PostgreSQL gets its name
  2009 : MongoDB : Redis
  2010 : Oracle owns MySQL
  2019 : Milvus and Pinecone, vector databases
  2020 : Supabase
  2021 : Neon : pgvector
  2025 : Databricks agrees to buy Neon
```

## Why each step happened

- **Oracle and MySQL:** relational tables, SQL and transactions (ACID). Oracle is the paid enterprise choice. MySQL was free and easy, and powered the early web (the LAMP stack).
- **PostgreSQL:** open source, strict SQL, JSON columns (`jsonb`) and extensions (PostGIS, pgvector). In the 2025 Stack Overflow survey **58.2% of professional developers** used it, MySQL 39.6%, Oracle 10.4%.
- **NoSQL (2009 on):** MongoDB stores JSON-like documents with a flexible schema. Redis keeps data in memory for caches and sessions. You trade joins for speed and flexibility. Many teams now use Postgres `jsonb` instead.
- **Managed and serverless Postgres:** nobody wants to run database servers. **Neon** separates storage and compute, scales to zero and branches databases like Git. **Supabase** adds auth, storage and an instant API on top of Postgres.
- **Vector databases (2019 on):** an LLM turns text into a list of numbers (an **embedding**). Similar meaning gives close numbers. A vector database finds the closest ones fast. Dedicated tools exist (Pinecone, Milvus). **pgvector** adds the same to Postgres, which is why many teams skip a separate tool.

!!! note "Note"
    Neon's acquisition by Databricks was announced in May 2025. Check Neon's current free limits before you rely on it. The vector-database dates are approximate.

## Try it

1. Create a free Neon project. In its SQL editor run `CREATE TABLE crops (id serial PRIMARY KEY, name text, price int);`, insert 3 rows, and `SELECT` them.
2. Add a column `info jsonb`. Insert `'{"season": "rabi"}'`. Query it with `SELECT info->>'season' FROM crops;`.
3. Write the same `CREATE TABLE` for MySQL and for Oracle. List three differences (auto-increment, text types, `LIMIT` vs `FETCH FIRST`).

## Practice here

<div class="lab" data-kind="sql" data-src="data/sql-07.json"></div>

!!! abstract "Where this leads"
    **roadmap.sh:** [SQL](https://roadmap.sh/sql), [PostgreSQL](https://roadmap.sh/postgresql-dba). Nodes to look for: *Basic SQL syntax*, *Joins*, *Indexes*.

## Further reading

- [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html), [Neon docs](https://neon.com/docs/introduction), [Supabase docs](https://supabase.com/docs), [pgvector](https://github.com/pgvector/pgvector)
- [Stack Overflow Developer Survey 2025: Technology](https://survey.stackoverflow.co/2025/technology)
- [Databricks press release on Neon (14 May 2025)](https://www.databricks.com/company/newsroom/press-releases/databricks-agrees-acquire-neon-help-developers-deliver-ai-systems)
- [School of SRE: relational databases](https://linkedin.github.io/school-of-sre/level101/databases_sql/intro/), [NoSQL](https://linkedin.github.io/school-of-sre/level101/databases_nosql/intro/)
- Dates: Wikipedia on [Oracle Database](https://en.wikipedia.org/wiki/Oracle_Database), [MySQL](https://en.wikipedia.org/wiki/MySQL), [PostgreSQL](https://en.wikipedia.org/wiki/PostgreSQL), [MongoDB](https://en.wikipedia.org/wiki/MongoDB), [Redis](https://en.wikipedia.org/wiki/Redis), [vector databases](https://en.wikipedia.org/wiki/Vector_database)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** the timeline, then one question per era: "what could the last one not do?"
- **Lab (40):** Try it 1 to 3. Everyone leaves with a working free Postgres project.
