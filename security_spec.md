# Security Specification — BEYOND BELIEFS

## 1. Data Invariants
1. **Identity & PII Isolation**: User profiles (`/users/{userId}`) contain email addresses and are readable only by the profile owner or an admin (`kandulasumana20@gmail.com` or document in `/admins/{uid}`). Users cannot self-assign admin roles.
2. **Verified Write Gate**: Every write operation requires `request.auth != null && request.auth.token.email_verified == true`.
3. **Story Moderation Integrity**: Community members may only create stories with `status == 'pending'`, `supportCount == 0`, and `authorUid == request.auth.uid`. Only verified admins can transition `status` to `'approved'` or `'rejected'`. Unauthenticated or non-admin list queries only return `status == 'approved'` (or the user's own `authorUid == request.auth.uid`).
4. **Atomic Support & Pledge Counters**: Incrementing `supportCount` on `/stories/{storyId}` or `pledgeCount` on `/campaigns/{campaignId}` must occur in the same atomic batch that creates `/supports/{uid}` or `/pledges/{uid}`, verified via `existsAfter(...) && !exists(...)`.
5. **Immutable Audit Fields & Server Time**: `createdAt`, `authorUid`, `createdBy`, `uid` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unverified Email Spoofing**: Admin email `kandulasumana20@gmail.com` with `email_verified: false` attempts to approve a story or write `/admins/{uid}` -> `PERMISSION_DENIED`.
2. **Self-Assigned Admin Privilege**: Regular user attempts to create `/admins/{theirUid}` -> `PERMISSION_DENIED`.
3. **Shadow Field Injection on User Profile**: User creates `/users/{uid}` with extra field `isAdmin: true` -> `PERMISSION_DENIED` (`hasOnly`).
4. **Direct Story Self-Approval**: Regular user creates `/stories/{id}` with `status: 'approved'` -> `PERMISSION_DENIED`.
5. **Author Impersonation**: User A creates `/stories/{id}` with `authorUid: userB` -> `PERMISSION_DENIED`.
6. **Non-Atomic Counter Inflation**: User updates `/stories/{id}` `supportCount` without creating `/stories/{id}/supports/{uid}` in the same batch -> `PERMISSION_DENIED` (`existsAfter`).
7. **Duplicate Pledge Replay**: User attempts to increment `/campaigns/{id}` `pledgeCount` a second time when `/pledges/{uid}` already exists -> `PERMISSION_DENIED` (`!exists`).
8. **Pending Story Scraping**: Unauthenticated user calls `list` on `/stories` without `status == 'approved'` filter -> `PERMISSION_DENIED` (`allow list` enforces `resource.data.status == 'approved'`).
9. **User PII Scraping**: Authenticated User A attempts `get` or `list` on `/users/{userB}` -> `PERMISSION_DENIED`.
10. **Path ID Poisoning**: User attempts to create `/stories/invalid$$id` or a 1KB ID -> `PERMISSION_DENIED` (`isValidId`).
11. **Backdated Timestamp Forgery**: User creates `/quizAttempts/{id}` with a client-supplied past timestamp instead of `serverTimestamp()` -> `PERMISSION_DENIED` (`createdAt == request.time`).
12. **Ghost Field / Oversized Payload**: User creates `/stories/{id}` with 10,000-character `content` or extra `featured: true` key -> `PERMISSION_DENIED`.
