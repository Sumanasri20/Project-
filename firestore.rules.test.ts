/**
 * Adversarial Security Rules Specification Tests ("Dirty Dozen")
 * Verifies identity, integrity, PII isolation, and atomic counter invariants
 * against firestore.rules when run with @firebase/rules-unit-testing.
 */

export const DIRTY_DOZEN_CASES = [
  {
    id: 1,
    name: 'Unverified Email Admin Spoof',
    collection: '/stories/story_1',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    reason: 'request.auth.token.email_verified must be true',
  },
  {
    id: 2,
    name: 'Self-Assigned Admin Escalation',
    collection: '/admins/user_1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'Only existing verified admin may write /admins',
  },
  {
    id: 3,
    name: 'Shadow Field Injection on User Profile',
    collection: '/users/user_1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'keys().hasOnly rejects unapproved fields like isAdmin',
  },
  {
    id: 4,
    name: 'Story Self-Approval Bypass',
    collection: '/stories/story_2',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'Non-admin create must set status == pending',
  },
  {
    id: 5,
    name: 'Story Author Impersonation',
    collection: '/stories/story_3',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'authorUid must equal request.auth.uid',
  },
  {
    id: 6,
    name: 'Non-Atomic Support Counter Inflation',
    collection: '/stories/story_1',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    reason: 'existsAfter(/supports/uid) enforces atomic batch write',
  },
  {
    id: 7,
    name: 'Duplicate Campaign Pledge Replay',
    collection: '/campaigns/camp_1',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    reason: '!exists(/pledges/uid) blocks duplicate pledge increments',
  },
  {
    id: 8,
    name: 'Unfiltered Pending Story Scraping',
    collection: '/stories',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    reason: 'allow list requires resource.data.status == approved or ownership/admin',
  },
  {
    id: 9,
    name: 'Cross-User PII Profile Read',
    collection: '/users/user_2',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    reason: 'PII isolation limits /users/{uid} read to owner or admin',
  },
  {
    id: 10,
    name: 'Path ID Poisoning',
    collection: '/stories/bad$$id',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isValidId enforces ^[a-zA-Z0-9_\\-]+$ and <= 128 chars',
  },
  {
    id: 11,
    name: 'Client Timestamp Forgery',
    collection: '/quizAttempts/attempt_1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'createdAt must equal request.time',
  },
  {
    id: 12,
    name: 'Oversized Content Payload',
    collection: '/stories/story_4',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'content.size() must be <= 3000',
  },
] as const;
