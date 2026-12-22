# Authenticating requests

To authenticate requests, include an **`Authorization`** header with the value **`"Bearer YOUR_API_KEY"`**.

All authenticated endpoints are marked with a `requires authentication` badge in the documentation below.

Create a key in the dashboard under <b>Settings &rarr; API keys</b>. It is shown once.

Each key carries one or more abilities and an endpoint accepts only the ones it lists:

<ul>
<li><code>read</code> &mdash; every GET</li>
<li><code>write</code> &mdash; push contacts, edit and reject drafts, manage automations and mailboxes</li>
<li><code>approve</code> &mdash; approve a draft so it sends</li>
</ul>

Give a key only what it needs. A tool that just pushes leads needs <code>write</code>,
not <code>read</code>.

Wrong key gives 401; a valid key without the right ability gives 403, and the message
says which ability was missing.
