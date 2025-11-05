# 🔗 Link Shorter — Full-Stack URL Shortener

A simple yet powerful **full-stack web application** that lets you create, manage, and share short links — just like TinyURL.  

This repository includes everything you need to run the app.  
The only setup required is adding your own `.env` file.

---

## ⚙️ Environment Setup

Create a `.env` file in the root directory with the following content:

```env
PORT=3000
MONGODB_URI=your-mongodb-atlas-url.com/linkshorter2
BASE_URL=https://your-domain:3000
```
💡 Tip: If you already have a file named datafile, simply rename it to .env.

🐳 Run with Docker
Build and run the container in one line:


```bash
docker build -t linkshorter . && docker run --rm -d -p 3000:3000 --env-file .env linkshorter
```
Once it’s running, open http://localhost:3000 in your browser 🎉

🌐 Web Application Preview
Here’s what the app looks like:

<img width="1919" height="859" alt="image" src="https://github.com/user-attachments/assets/c0feefd8-0dc1-4cfc-97b3-bb145d1cfadc" />
💬 Feedback & Contributions
Got ideas or improvements?
Feel free to open a PR or share your feedback — contributions are always welcome!

📧 Email: iam@shivam-singh.com
