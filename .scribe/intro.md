# Introduction



<aside>
    <strong>Base URL</strong>: <code>http://localhost:8000</code>
</aside>

    Push leads in, read what came back out, and run the sequences that sit between the two.

    Everything answers in the same shape, so one field tells you whether a call worked:

    ```json
    {"success": true, "message": "ok", "data": {}}
    ```

    List endpoints add a `meta` object with `page`, `per_page`, `total` and `last_page`.
    Take `?per_page=` up to 200 and page with `?page=`.

    <aside>A machine-readable OpenAPI spec is at <b>/docs/openapi.yaml</b> and a
    Postman collection at <b>/docs/collection.json</b>.</aside>

    ## Two actions are switched off by default

    Approving a draft (<code>POST /api/messages/{id}/approve</code>) and un-suppressing an
    address (<code>DELETE /api/suppressions/{email}</code>) both return 403 unless an
    administrator turns them on. They are held back because each removes a safeguard
    rather than just moving data: the first sends a real email with nobody having read
    it, the second resumes emailing a person who asked us to stop.

    ## Before you push contacts

    Read `GET /api/suppressions` first. Pushing an address that is on that list is
    accepted and then silently does nothing, so a caller that does not check keeps
    offering people who already opted out and never learns why.

