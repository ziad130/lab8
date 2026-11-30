# CSE343 Lab 8 — Mini-Twitter REST API

An Express backend that stores posts in a JavaScript array. Posts and their IDs reset when the server restarts.

## Run locally

Use Node.js 18 or later. In PowerShell, run:

```powershell
node --version
npm.cmd --version
npm.cmd install
npm.cmd start
```

The base URL is `http://127.0.0.1:3000`. Set `PORT` to choose a different local port.

## API documentation

| Method | Path | Request body | Success |
| --- | --- | --- | --- |
| GET | `/` | None | `200 OK` with API name and collection path |
| GET | `/posts` | None | `200 OK` with an array of posts, initially `[]` |
| POST | `/posts` | `title` and `content` | `201 Created` with the new post and a `Location` header |
| GET | `/posts/:id` | None | `200 OK` with the matching post |
| PUT | `/posts/:id` | `title` and `content` | `200 OK` with both fields replaced and the ID preserved |
| DELETE | `/posts/:id` | None | `204 No Content` with an empty body |

Send `Content-Type: application/json` with POST and PUT. Both fields must be non-empty strings after trimming. The server assigns positive integer IDs.

### Create a post

```powershell
$body = @{title = 'Lab 8'; content = 'My first post'} | ConvertTo-Json
Invoke-RestMethod http://127.0.0.1:3000/posts -Method Post -ContentType 'application/json' -Body $body
```

Example response on a fresh server:

```json
{"id":1,"title":"Lab 8","content":"My first post"}
```

### Read, update and delete

```powershell
Invoke-RestMethod http://127.0.0.1:3000/posts
Invoke-RestMethod http://127.0.0.1:3000/posts/1
$body = @{title = 'Lab 8 update'; content = 'Edited post'} | ConvertTo-Json
Invoke-RestMethod http://127.0.0.1:3000/posts/1 -Method Put -ContentType 'application/json' -Body $body
Invoke-RestMethod http://127.0.0.1:3000/posts/1 -Method Delete
```

### Errors

Errors return JSON such as `{"error":"Post not found"}`. Invalid JSON or missing/blank fields return `400 Bad Request`. Unknown posts and paths return `404 Not Found`.
