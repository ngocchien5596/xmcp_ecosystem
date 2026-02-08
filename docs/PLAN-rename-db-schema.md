# PLAN: Rename Database and Restructure Schemas

Rename the unified database to `xmcp_ecosystem` and align schema names with their respective domains (`meal_management`, `port_management`).

## 🛑 Phase 0: Confirmed Requirements

1. **Schema Renaming**:
    - `public` -> `meal_management`
    - `auth` -> `central_auth`
    - `qltau` -> `port_management`
2. **External Dependencies**: None.
3. **Execution Mode**: Automated by AI ( Antigravity) after user disconnects servers.
4. **Data Backup**: Required before execution.

## Phase 1: Preparation & Backup
- [ ] User stops ALL active servers (`Ctrl+C` in all terminals).
- [/] Execute Backup: `pg_dump -U meal_user -h 127.0.0.1 meal_management > G:\Source-code\xmcp\backup_meal_management.sql` (Searching for pg_dump.exe)
- [ ] Verify backup file exists and has size.

## Phase 2: Database Restructuring (SQL)
- [ ] Rename Database: `ALTER DATABASE meal_management RENAME TO xmcp_ecosystem;`
- [ ] Connect to `xmcp_ecosystem`:
    - `ALTER SCHEMA public RENAME TO meal_management;`
    - `ALTER SCHEMA auth RENAME TO central_auth;`
    - `ALTER SCHEMA qltau RENAME TO port_management;`

## Phase 3: Configuration Updates
- [ ] Update `apps/central-auth/auth-service/.env`
- [ ] Update `apps/meal-management/api/.env`
- [ ] Update `apps/port-management/server/.env`

## Phase 4: Code & Prisma Sync
- [ ] Run `npx prisma generate` in all affected server apps.
- [ ] Verify that no hardcoded schema references exist in the source code (other than `.env`).

## Phase 5: Verification
- [ ] Connectivity test for each app.
- [ ] Cross-app authentication flow check.
- [ ] Data integrity check in the new schemas.

## Phase 6: Docker Infrastructure Renaming
- [x] Update [docker-compose.dev.yml](file:///g:/Source-code/xmcp/ecosystem/docker-compose.dev.yml) with new container names (`xmcp-db`, `xmcp-redis`, `xmcp-adminer`).
- [x] Executed: `docker compose -f g:\Source-code\xmcp\ecosystem\docker-compose.dev.yml up -d --remove-orphans`
