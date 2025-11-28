# 🛒 AIMS - Academic Integrated Media Store

## 📌 Tổng Quan Dự Án

AIMS (Academic Integrated Media Store) là một hệ thống thương mại điện tử (E-commerce) được phát triển cho môn học **Nhập Môn Công Nghệ Phần Mềm (ITSS)**. Dự án cung cấp nền tảng mua bán trực tuyến các sản phẩm media (Sách, CD, DVD) với đầy đủ chức năng từ quản lý giỏ hàng, đặt hàng, đến quản trị sản phẩm cho Admin.

### 🚀 Công Nghệ Sử Dụng

**Backend:**
- Java Spring Boot 3.5.x
- Spring Data JPA (Hibernate)
- PostgreSQL Database
- Maven (Build tool)

**Frontend:**
- React 18 + Vite
- Tailwind CSS v4
- React Router DOM v6
- Axios (HTTP Client)
- Context API (State Management)

---

## ✅ Yêu cầu Cài Đặt (Prerequisites)

Trước khi bắt đầu, đảm bảo máy tính của bạn đã cài đặt các phần mềm sau:

### 1. Java Development Kit (JDK)
- **Phiên bản:** JDK 17 hoặc cao hơn
- **Kiểm tra:** Mở Terminal/CMD và chạy:
- **Tải về:** [Oracle JDK](https://www.oracle.com/java/technologies/downloads/) hoặc [OpenJDK](https://openjdk.org/)

### 2. Node.js và npm
- **Phiên bản:** Node.js v18 trở lên
- **Kiểm tra:**
- **Tải về:** [https://nodejs.org/](https://nodejs.org/)

### 3. PostgreSQL
- **Phiên bản:** PostgreSQL 13 trở lên
- **Kiểm tra:**
- **Tải về:** [https://www.postgresql.org/download/](https://www.postgresql.org/download/)

### 4. Maven (Không bắt buộc)
- Dự án đã có sẵn **Maven Wrapper** (`./mvnw`), không cần cài đặt Maven riêng
- Nếu muốn dùng Maven global: [https://maven.apache.org/download.cgi](https://maven.apache.org/download.cgi)

### 5. IDE (Khuyến nghị)
- **Backend:** IntelliJ IDEA, Eclipse, hoặc VS Code
- **Frontend:** VS Code với extensions: ESLint, Prettier, Tailwind CSS IntelliSense

---

## 🔧 Hướng Dẫn Cài Đặt & Chạy Dự Án

### **Bước 1: Chuẩn Bị Database**

#### 1.1. Khởi động PostgreSQL
Đảm bảo PostgreSQL đang chạy trên máy của bạn.

#### 1.2. Tạo Database
Mở **pgAdmin** hoặc **Terminal** và chạy lệnh SQL sau:


**⚠️ Lưu ý quan trọng:**
- **KHÔNG CẦN** import file SQL thủ công
- **Dữ liệu mẫu sẽ tự động được tạo** khi chạy Backend lần đầu tiên
- Bao gồm:
  - 17 sản phẩm (6 Books, 5 CDs, 6 DVDs)
  - 2 tài khoản user: `admin/123` và `user/123`

#### 1.3. Cấu Hình Username/Password (Nếu cần)
Nếu PostgreSQL của bạn dùng username/password khác với mặc định, hãy cập nhật trong file cấu hình Backend (xem Bước 2).

---

### **Bước 2: Chạy Backend (Spring Boot)**

#### 2.1. Di chuyển vào thư mục Backend

#### 2.2. Cấu hình Database
Mở file `src/main/resources/application.properties` và kiểm tra cấu hình:

<!-- spring.datasource.url=jdbc:postgresql://localhost:5432/aims_db
spring.datasource.username=postgres
spring.datasource.password=your_password_here

Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

Server Configuration
server.port=8080 -->

**Thay đổi cần thiết:**
- `spring.datasource.username`: Thay bằng username PostgreSQL của bạn
- `spring.datasource.password`: Thay bằng password PostgreSQL của bạn

#### 2.3. Chạy Backend Server
**Trên Windows:**
<!-- mvn spring-boot:run -->

#### 2.4. Kiểm Tra Backend Đã Chạy
Sau khi khởi động thành công, bạn sẽ thấy log:
<!-- Started AimsApplication in X.XXX seconds
 Seeding completed! Added 17 media items
 Users seeded: admin (ADMIN), user (CUSTOMER) -->
 
Backend API sẽ chạy tại: [**http://localhost:8080**](http://localhost:8080)

---

### **Bước 3: Chạy Frontend (React + Vite)**

#### 3.1. Mở Terminal/CMD mới (không đóng Terminal của Backend)

#### 3.2. Di chuyển vào thư mục Frontend

#### 3.3. Cài đặt Dependencies
<!-- npm install -->
#### 3.4. Chạy Development Server
<!-- npm run dev -->