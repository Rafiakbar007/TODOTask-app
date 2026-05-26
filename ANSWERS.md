# ANSWERS

## 1. How to Run

No heavy installations are needed. The code will run perfectly on systems with Node.js.

Run following command:

```bash
node index.js
```

---

## 2. Stack Choice

I chose JavaScript CLI because it is lightweight, fast to build, and easy to run on a fresh machine. I wanted to keep it simple and very basic as my first assignment so choose to go with JS CLI.

Using a larger framework like MERN would add unnecessary complexity.

---

## 3. One Real Edge Case

File: tasks.js

Edge case handled:

The application checks whether tasks.json exists or is empty before parsing JSON.

Example handling:

```js
if (!fs.existsSync(FILE)) {
    return [];
}

if (data.trim() === "") {
    return [];
}
```

Without this handling, `JSON.parse()` could throw an error when the file is missing or empty, causing the application to crash.

---

## 4. AI Usage

Used ChatGPT for project planning and how to use git side by side.

For edge case handling consulted chatgpt to understand what it is and how it will be handled and how to implement it then did it myself.

---

## 5. Honest Gap

Input validation can be improved.

With another day, I would validate empty task titles and invalid priorities.

It can be made more better and extensive. Will improvise on it in future.