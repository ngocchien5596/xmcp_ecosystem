# PLAN: Account Management Migration

Migrate "Manual Account Creation" and "Excel Import" functionality from Meal Management to Central Auth Portal, with columns synchronized to the Admin User List.

## Overview
Port the user management enhancements to Central Auth to allow bulk loading and easier manual entry of enterprise users.

**Project Type:** WEB (Next.js) + BACKEND (Express/Prisma)

## Success Criteria
- [ ] Excel Template matches the "Danh sách tài khoản" table columns (Mã NV, Họ tên, Tên đăng nhập, Email, Phòng ban, Chức vụ).
- [ ] Backend supports importing new users AND updating existing ones via Excel (Collision check logic).
- [ ] Manual "Thêm mới" form includes all necessary enterprise fields.
- [ ] Default password logic: Ensure both manual and Excel imports use `123456` as the default password.
- [ ] Import Result Screen: Display summary of created, updated, and failed items.
- [ ] UI follows "Golden Style" (Viettel Red, standard rounded corners, premium shadows).

## Tech Stack
- **Backend:** Node.js, Express, Prisma, `exceljs`, `multer`.
- **Frontend:** React, Next.js, `lucide-react`, `tailwind-css`, `axios`.

## File Structure
### auth-service (Backend)
- `src/controllers/user.controller.ts`: Add `importUsers` and `downloadTemplate`.
- `src/routes/user.routes.ts`: New routes: `GET /template`, `POST /import`.
- `package.json`: Add `exceljs`.

### portal (Frontend)
- `src/app/admin/users/page.tsx`: Add "Nhập Excel" action button.
- `src/app/admin/users/import/page.tsx`: [NEW] Drag-and-drop import page.
- `src/lib/api.ts`: Add helper methods for Excel endpoints.

## Task Breakdown

### Phase 1: Backend Implementation (P1)
- [ ] **Task 1.1**: Install `exceljs` in `auth-service`.
- [ ] **Task 1.2**: Update `user.controller.ts` with `downloadTemplate` logic (using ExcelJS to generate template with dropdowns for Dept/Pos).
- [ ] **Task 1.3**: Update `user.controller.ts` with `importUsers` logic (handle mapping: Mã NV, Họ tên, Tên đăng nhập, Email, v.v.).
- [ ] **Task 1.4**: Register routes in `user.routes.ts`.

### Phase 2: User List Enhancement (P2)
- [ ] **Task 2.1**: Update `admin/users/page.tsx` to add the "Nhập Excel" button next to "Tạo người dùng".
- [ ] **Task 2.2**: Ensure manual creation form (`admin/users/create/page.tsx`) matches the required fields.

### Phase 3: Import Page Implementation (P2)
- [ ] **Task 3.1**: Create `admin/users/import/page.tsx` with high-fidelity UI.
- [ ] **Task 3.2**: Implement file selection, validation, and upload logic.
- [ ] **Task 3.3**: Implement import result display (Success/Failed items).

## Key Decisions (Finalized)
1.  **Columns**: Mã NV, Họ tên, Tên đăng nhập, Email, Phòng ban, Chức vụ. (Status and Password removed).
2.  **Upsert Logic**: Check duplication by `employeeCode` or `username`. Update if exists, create if new.
3.  **Default password**: `123456` for all.
4.  **Result Screen**: Detailed summary mandatory.

## Phase X: Verification
- [ ] Verify template download works and opens in Excel.
- [ ] Import 10 users with valid data.
- [ ] Import users with existing `employeeCode` (Verify Update logic).
- [ ] Check branding consistency (Viettel Red, rounded-2xl/rounded-3xl).
