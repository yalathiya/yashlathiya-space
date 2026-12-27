We use the terms master–slave, read replica and failover casually in discussions. But very few of us have actually explored what happens underneath. I recently set it up on MySQL 8.4 with two servers on my local machine, and here's the technical breakdown.

## Why Is It Needed?

A single database server handles both writes and heavy reads like reports and dashboards. As data grows, long-running read queries compete for the same CPU, disk I/O and buffer pool that transactional writes need.

Replication solves this by keeping a live copy on another server. Reads go to the replica, writes stay on the source, and the same replica can be promoted if the source fails or used to take backups without touching production.

## How Does It Work?

Every committed transaction on the source is written to the **binary log**. The replica connects to the source like a normal client, and a dedicated **dump thread** on the source streams binlog events to it. The replica's **receiver thread** writes these events into a **relay log**, and **applier threads** replay them on the replica's own data.

In MySQL 8.4, multiple applier threads apply independent transactions in parallel while still committing them in the source's order.

## How Does the Replica Know Where to Resume After a Restart?

That's where **GTID** (Global Transaction Identifier) comes in. Every transaction gets a unique ID in the form `server_uuid:sequence_number`. On connecting, the replica sends the set of GTIDs it has already executed, and the source streams only what's missing.

No binlog file names, no byte positions, no manual tracking. This is also what makes failover and re-pointing replicas almost trivial.

## So the Replica Can Work as a Backup, Right?

No. Replication copies everything, including mistakes. A wrong `DELETE` on the source reaches the replica within milliseconds.

Replication is also asynchronous by default, so the replica can be slightly behind. If a user saves an invoice and the next screen reads from the replica, the entry may not be visible yet. Applications must route read-after-write queries to the source.

## Recommendations

A few things I'd recommend to anyone implementing it:

- Keep GTID mode and `enforce_gtid_consistency` ON on both servers.
- Lock the replica with `super_read_only` so even root can't write to it by mistake.
- Use the Clone plugin to seed a replica instead of dump and restore. Clone copies data files physically and carries GTID state, so replication resumes automatically.

Also worth knowing: MySQL has replaced master/slave terminology with source/replica. Old statements like `START SLAVE` and `CHANGE MASTER TO` are removed in 8.4.
