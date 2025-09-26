# 📦 stark CLI

Custom CLI tool giúp khởi tạo nhanh dự án React (Vite + TypeScript + Redux Toolkit + React Router + React Query + Axios).

---

## ✨ Features

- 🚀 Tạo project React với Vite + TypeScript
- ⚛️ Redux Toolkit tích hợp sẵn
- 🌐 React Router v6
- 🔍 React Query
- 📡 Axios setup mặc định
- 🎨 Logger với màu sắc trực quan

---

## 🔧 Cài đặt

Vì CLI này để trong **Git private repo**, bạn cần có quyền truy cập (SSH key hoặc Personal Access Token).

### Cài đặt toàn cục (global)

```sh
npm install -g git+ssh://git@github.com:your-org/stark-cli.git
```

hoặc nếu dùng HTTPS với token:

```sh
npm install -g https://<TOKEN>@github.com/your-org/stark-cli.git
```

### Cài đặt cục bộ (local)

```sh
npm install git+ssh://git@github.com:your-org/stark-cli.git
```

---

## 🚀 Sử dụng

Sau khi cài đặt toàn cục, bạn có thể dùng lệnh:

```sh
stark-cli init my-app
```

CLI sẽ tạo dự án React với cấu hình sẵn.

Sau khi chạy xong, di chuyển vào thư mục:

```sh
cd my-app
npm run dev
```

---

## 🛠 Development

Clone project:

```sh
git clone git@github.com:your-org/stark-cli.git
cd stark-cli
npm install
```

Chạy thử trực tiếp (không cần install):

```sh
node ./bin/index.js init my-app
```

---

## 📜 Scripts

- `npm link` → để link CLI cục bộ thành global (`stark-cli` sẽ chạy trực tiếp).
- `npm version patch` → tăng version + tạo git tag.
- `npm unlink` → gỡ link CLI cục bộ.

---

## 👨‍💻 Team Usage

Mỗi khi bạn push version mới, người khác chỉ cần update bằng:

```sh
npm install -g git+ssh://git@github.com:your-org/stark-cli.git
```
