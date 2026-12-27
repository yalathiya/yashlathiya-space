About a year ago, when I was still fairly new to working on production systems, my colleague Dimple noticed that one of our reports was missing records.

The query behind it was not a small one. It had multiple joins, a bunch of filters, GROUP BY and HAVING. So, our first thought was obvious: something in the query was wrong.

We broke it down piece by piece. We checked every join condition and every filter & ran each part separately. Everything looked correct, but rows were still going missing. Eventually we narrowed it down to one join. The same code was clearly present in both tables, and the join still wasn’t matching them.

We copied the values into Notepad and they looked exactly the same. Then we ran `HEX()` on both columns, and the bytes were different. That’s when I actually understood the internals of charset and collation, instead of just setting `utf8mb4` and moving on.

## Charset vs. Collation

**Charset** is how a character gets saved as bytes. **Collation** is the rule MySQL follows to decide whether two strings are equal and how to sort them. So two tables can hold what looks like the same text and still disagree on whether it matches.

That’s exactly what had happened to us. The two tables were created at different times with different collations, and they didn’t agree on what “equal” means. Something as small as a trailing space was enough for one side to say “match” and the other to say “no match.”

## More Ways This Can Bite You

While fixing it, we found a few more:

- The same character can be stored as different bytes if the app ever connected with the wrong charset.
- A non-breaking space pasted from Excel looks exactly like a normal space, and `TRIM()` doesn’t remove it.
- When collations don’t match, MySQL converts one side before comparing, so the index on that column isn’t used and the query gets slow.

## What We Do Now

Right now, we have a set of standards for charset and collation in our databases. Every new table follows it, no exceptions. New joiners may see it as one more rule in the checklist, and that’s fine. Sooner or later they run into a join that “should work” but doesn’t in their personal projects, and then the rule makes sense to them.

Since then, whenever a query gives a weird result and the logic looks fine, the first thing I run is:

```sql
SELECT code, HEX(code) FROM table_name;
```

I run it on both tables. If the hex is different, stop debugging the query and look at the data.

Debugging it alongside a colleague taught me more than any article on the topic did.
