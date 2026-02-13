1️⃣ Open Terminal and Go to Project Folder
cd C:\Users\Abhishek\Downloads\passive-ai-captcha-system

2️⃣ Activate Virtual Environment (VERY IMPORTANT)
venv\Scripts\activate


If successful, you’ll see:

(venv) PS C:\Users\Abhishek\Downloads\passive-ai-captcha-system>


If you don’t see (venv) → backend will not work.

🧠 If First Time or Venv Missing

If venv folder does not exist, run once:

python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt


After that, you don't need to reinstall again.

🚀 3️⃣ Start Python Backend (FastAPI)
uvicorn backend.main:app --reload


If working, you will see something like:

Uvicorn running on http://127.0.0.1:8000


Backend is now running.

🌐 4️⃣ Start Frontend (React + Vite)

Open another terminal window (keep backend running).

Then:

cd C:\Users\Abhishek\Downloads\passive-ai-captcha-system
npm install   # only if first time
npm run dev


You’ll see:

Local: http://localhost:5173/


Open that in browser.

🎯 Summary (Quick Version)

Every time:

cd C:\Users\Abhishek\Downloads\passive-ai-captcha-system
venv\Scripts\activate
uvicorn backend.main:app --reload


And in second terminal:

npm run dev

🛑 To Stop Everything

Press:

Ctrl + C


In both terminals.