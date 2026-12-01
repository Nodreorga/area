# Database Technologies Comparison: MongoDB vs SQLite vs PostgreSQL
## 1. General Overview
 
This document compares three database technologies tested for the AREA project:
 
**MongoDB:** A document-oriented NoSQL database storing JSON-like documents. It was considered mainly because it integrates easily with Python (FastAPI), which was one of our backend options.
**SQLite:** A lightweight relational database embedded in the application and stored in a single file, with no separate server.
**PostgreSQL:** A full-featured open-source relational database server, known for its reliability, standards compliance and JSON support.
 
The objective is to compare these technologies across 6 categories, considering the needs of our project: storing users, connected services and AREAs (trigger → action workflows) behind a NestJS REST API, with a professional approach to security and availability.
 
The evaluations are qualitative:
 
3: Excellent
2: Good, with some limitations or additional implementation effort
1: More complex to implement or limited in certain areas.
 
## 2. Data Model and Integrity
 
| Criterion | MongoDB | SQLite | PostgreSQL |
|:---:|:---:|:---:|:---:|
| Relational modeling (users, services, AREAs) | **2** Possible, but relations are managed by the application | **3** Native | **3** Native |
| ACID transactions | **2** Multi-document transactions available, but require a replica set | **3** Full support | **3** Full support |
| Constraints and foreign keys | **1** No foreign keys, integrity enforced in code | **2** Foreign keys must be enabled explicitly, limited data types | **3** Complete constraints and types |
| Flexible data (service-specific parameters) | **3** Native documents | **2** JSON functions available | **3** `JSONB` with indexing |
| Schema migrations | **2** Schemaless, but no formal migration process | **2** Limited `ALTER TABLE` | **3** Mature migration tools |
 
Analysis:
 
AREA data is highly relational: a user owns AREAs, an AREA links one action to one reaction, and both belong to a service. A relational model enforces these links directly.
 
PostgreSQL also covers MongoDB's main advantage: service-specific parameters, which vary from one API to another, can be stored in a `JSONB` column.
 
## 3. Security
 
| Criterion | MongoDB | SQLite | PostgreSQL |
|:---:|:---:|:---:|:---:|
| Authentication and roles | **3** Built-in users and roles | **1** No user management, relies on file permissions | **3** Roles and privileges |
| Encryption in transit (TLS) | **3** Supported | **1** Not applicable, no network access | **3** Supported |
| Encryption at rest | **2** Mostly in paid or managed offers | **1** Requires extensions | **2** Disk-level encryption or `pgcrypto` |
| Fine-grained access control | **2** Role-based per collection | **1** None | **3** Row-level security |
| Injection resistance | **2** NoSQL injection possible with unvalidated input | **3** Parameterized queries | **3** Parameterized queries |
 
Analysis:
 
SQLite has no access control of its own: anyone who can read the file can read all the data. This is a weakness for an application storing OAuth tokens of third-party services.
 
PostgreSQL offers roles, TLS and row-level security out of the box.
 
## 4. Performance and Scalability
 
| Criterion | MongoDB | SQLite | PostgreSQL |
|:---:|:---:|:---:|:---:|
| Concurrent reads and writes | **3** Excellent | **1** Single writer at a time | **3** Excellent (MVCC) |
| Horizontal scaling | **3** Native sharding | **1** Not possible | **2** Replicas and partitioning |
| Complex queries and joins | **2** Aggregation pipelines, joins are limited | **2** Good for small datasets | **3** Excellent query planner |
| Performance at our scale | **3** More than enough | **3** More than enough | **3** More than enough |
| Indexing | **3** Rich indexes | **2** Basic indexes | **3** Rich indexes (B-tree, GIN, partial) |
 
Analysis:
 
At the scale of our project, all three would perform well: SQLite alone would be sufficient for the expected volume of data and users.
 
The differences appear if the project grows. SQLite's single writer becomes a bottleneck as soon as several workers execute AREAs at the same time.
 
## 5. Integration and Operations
 
| Criterion | MongoDB | SQLite | PostgreSQL |
|:---:|:---:|:---:|:---:|
| NestJS integration | **3** `@nestjs/mongoose` | **3** TypeORM, Prisma, MikroORM | **3** TypeORM, Prisma, MikroORM |
| FastAPI integration | **3** Motor, Beanie | **3** SQLAlchemy | **3** SQLAlchemy, asyncpg |
| ORM and tooling maturity | **2** Good, but weaker support in some ORMs | **3** Excellent | **3** Excellent |
| Setup effort | **2** Separate server, replica set for transactions | **3** Nothing to install | **2** Separate server (one Docker Compose service) |
| Backup and restore | **3** Dedicated tools | **2** File copy, needs care during writes | **3** `pg_dump`, continuous archiving |
| Replication and high availability | **3** Replica sets | **1** None | **3** Streaming replication |
| Monitoring tooling | **3** Mature | **1** Minimal | **3** Mature |
 
Analysis:
 
MongoDB integrates very well with FastAPI, but this was not decisive: we chose NestJS for the backend, which works equally well with relational databases through TypeORM, Prisma or MikroORM.
 
SQLite is the simplest to set up, but it offers no replication or monitoring. PostgreSQL only adds one service to our Docker Compose.
 
## 6. Licensing
 
| Criterion | MongoDB | SQLite | PostgreSQL |
|:---:|:---:|:---:|:---:|
| License | **2** SSPL (source-available, not OSI open source) | **3** Public domain | **3** PostgreSQL License (permissive) |
| Commercial usage | **3** Permitted for our own application | **3** Permitted | **3** Permitted |
 
Analysis:
 
SQLite and PostgreSQL have no licensing constraints. MongoDB's SSPL does not prevent using it in our application, but it is more restrictive than the other two.
 
## 7. Overall Comparison
 
| Category | MongoDB | SQLite | PostgreSQL |
|:---:|:---:|:---:|:---:|
| Data model and integrity | **10/15** | **12/15** | **15/15** |
| Security | **12/15** | **7/15** | **14/15** |
| Performance and scalability | **14/15** | **9/15** | **14/15** |
| Integration and operations | **19/21** | **16/21** | **20/21** |
| Licensing | **5/6** | **6/6** | **6/6** |
| Total | **60/72 (83.33%)** | **50/72 (69.44%)** | **69/72 (95.83%)** |
 
## 8. Conclusion and Technology Selection
### Selected Technology: PostgreSQL
 
After comparing MongoDB, SQLite and PostgreSQL, we have decided to use PostgreSQL as the database of our project.
 
To be transparent, the scale of our project would be sufficiently served by SQLite: the expected number of users, AREAs and requests is small, and SQLite is the simplest option. However, we want a professional approach. SQLite has no access control, a single writer, no replication and no monitoring, which makes it unsuitable for a production service storing users' credentials and tokens.
 
MongoDB was tested mainly for its easy integration with FastAPI. Since we selected NestJS, this advantage no longer applies, and the relational nature of our data (users, services, AREAs, actions and reactions) fits a relational database better. PostgreSQL still handles the flexible part of our data through `JSONB`.
 
PostgreSQL offers the best balance: strong data integrity, security features, room to grow if the project scales, and a mature ecosystem with our NestJS backend, at the cost of one additional Docker Compose service.
 
## 9. Official Documentation and References
- **PostgreSQL:** [Official PostgreSQL Documentation](https://www.postgresql.org/docs/)
- **MongoDB:** [Official MongoDB Documentation](https://www.mongodb.com/docs/)
- **SQLite:** [Official SQLite Documentation](https://www.sqlite.org/docs.html)
- **SQLite limits:** [Appropriate Uses For SQLite](https://www.sqlite.org/whentouse.html)
- **PostgreSQL JSON:** [JSON Types](https://www.postgresql.org/docs/current/datatype-json.html)
Methodological note: The evaluations in this document are qualitative assessments, not benchmark results.
 
