export enum UserRole {
  SuperAdmin = 'Super Admin',
  SchoolAdmin = 'School Admin',
  RegistrationOperator = 'Registration Operator',
  Teacher = 'Teacher',
  Student = 'Student',
  Parent = 'Parent',
}

export enum DashboardView {
  Dashboard = 'Dashboard',
  Feed = 'Feed',
  Schools = 'Schools',
  Users = 'Users',
  Grades = 'Grades & Academics',
  ChatOversight = 'Chat Oversight',
  FilesAndStorage = 'Files & Storage',
  Announcements = 'Announcements',
  Reports = 'Reports',
  Branding = 'Branding',
  Settings = 'Settings',
  AuditLog = 'Audit Log',
  AcademicYear = 'Academic Year',
  Attendance = 'Attendance',
  Assignments = 'Assignments',
  TeacherPayments = 'Track Payments',
  TeacherSchedule = 'Set Schedule',
  AILessonPlanner = 'AI Lesson Planner',
  LessonPlanUpload = 'Lesson Plans',
  DeadlineManagement = 'Submission Deadlines',
  SubmissionTracking = 'View Submissions',
  PublishingManagement = 'Publish Grades & Attendance',
  Profile = 'My Profile',
  SchoolInfo = 'About School',
  Learners = 'Learners',
  Voting = 'Voting & Elections',
  QuizCategories = 'Quiz Categories',
  QuizDocuments = 'Quiz Documents',
  QuizBooks = 'Books Library',
  QuizAnalytics = 'Quiz Analytics',
  AdminQuizManagement = 'Admin Quiz Dashboard',
  Analytics = 'Enhanced Analytics',
  MessengerManagement = 'Messenger Management',
}

export enum StudentDashboardView {
    Grades = 'Grades',
    Attendance = 'Attendance',
    Assignments = 'Assignments',
    Payments = 'Payments',
}

// Basic user for login state
export interface User {
  id: string;
  name: string;
  role: UserRole;
}

// More detailed user for management
export interface SystemUser extends User {
  email: string;
  schoolId: string;
  createdAt: string;
  // Common fields for all users
  profilePicture?: string; // Base64 or URL
  coverPicture?: string; // Base64 or URL
  phoneNumber?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  dateOfBirth?: string;
  gender?: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  bloodType?: string;
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  // Role-specific properties
  subjects?: string[]; // For teachers
  exclusionRecord?: string; // For students
  students?: { id: string, name: string, school: string, schoolId: string }[]; // For parents
  // Student-specific
  currentClass?: string; // e.g., "Grade 10A", "Form 3B"
  currentGradeLevel?: string; // e.g., "Grade 10", "Form 3"
  rollNumber?: string;
  admissionDate?: string;
  previousSchool?: {
    name: string;
    address: string;
    yearsAttended: string;
    reasonForLeaving: string;
    lastGrade: string;
  };
  previousGradeSheet?: string; // Base64 image/PDF
  medicalRecords?: string; // Base64 image/PDF
  transferDocuments?: string[]; // Array of Base64 images/PDFs
  // Teacher-specific
  qualifications?: {
    degree: string;
    institution: string;
    year: string;
    certificateImage?: string; // Base64
  }[];
  teachingExperience?: string; // Years
  specializations?: string[];
  certifications?: string[]; // Teaching certifications
  employeeId?: string;
  department?: string;
  hireDate?: string;
  // Parent-specific
  occupation?: string;
  profession?: string; // Alternative to occupation
  employer?: string;
  workPhone?: string;
  relationshipToStudent?: string;
  // Admin-specific
  adminLevel?: string; // e.g., "School Administrator", "System Administrator"
  accessLevel?: string; // e.g., "Full School Access", "Global Access"
  responsibilities?: string[];
}


// Story Types
export interface Story {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  mediaUrl: string; // image or video URL
  mediaType: 'image' | 'video';
  caption?: string;
  createdAt: Date;
  expiresAt: Date;
  views: string[]; // Array of user IDs who viewed
  isViewed?: boolean; // For current user
}

export type ReactionType = 'like' | 'love' | 'haha' | 'wow' | 'sad' | 'angry';

export interface Reaction {
  userId: string;
  userName: string;
  type: ReactionType;
  timestamp: Date;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  timestamp: Date;
  likes: string[]; // Array of user IDs who liked
  replies?: Comment[];
}

export interface Post {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
  author: string;
  authorId?: string;
  authorAvatar?: string;
  date: string;
  category: string;
  reactions?: Reaction[];
  comments?: Comment[];
  shares?: number;
  visibility?: 'public' | 'friends' | 'private';
}

export interface School {
  id: string;
  name: string;
  principal: string;
  students: number;
  teachers: number;
}

export interface SchoolInfo {
  id: string;
  name: string;
  logo?: string; // Base64 or URL
  principal: string;
  vicePrincipals?: string[];
  yearFounded: string;
  motto?: string;
  mission?: string;
  vision?: string;
  description?: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  contactInfo: {
    phone: string;
    email: string;
    website?: string;
  };
  academicInfo: {
    curriculum: string; // e.g., "National Curriculum", "Cambridge"
    gradesOffered: string; // e.g., "Pre-K to Grade 12"
    academicCalendar?: string; // e.g., "September - June"
    languagesOfInstruction: string[];
  };
  admissionInfo: {
    registrationFees: string;
    tuitionFees?: string;
    applicationDeadline?: string;
    requiredDocuments: string[];
    requirements: string[];
    applicationProcess?: string;
  };
  facilities?: string[];
  extracurriculars?: string[];
  achievements?: string[];
  handbook?: string; // URL or PDF base64
  schoolCalendar?: string; // URL or PDF base64
  updatedAt?: string;
  updatedBy?: string;
}

export interface GradeCategory {
  id: string;
  name: string; // e.g., Quiz, Assignment, Test
  weight: number; // 0-1, used for overall calculation
}

export interface GradingSchema {
  id: string;
  schoolId: string;
  name: string; // e.g., "Default Percentage Based"
  categories: GradeCategory[];
  createdBy: string; // admin id
  createdAt: string;
  isDefault?: boolean;
}

export interface GradeEntry {
  categoryId: string;
  categoryName: string;
  score: number | null; // 0-100
}

export interface Grade {
  studentId: string;
  studentName: string;
  subject: string;
  entries: GradeEntry[]; // dynamic based on schema
  overall: number;
}

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'seen';
export type MessageType = 'text' | 'image' | 'video' | 'audio' | 'file' | 'sticker';

export interface MessageReaction {
  emoji: string;
  userId: string;
  userName: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  senderId?: string;
  text: string;
  timestamp: string;
  isMe: boolean;
  status?: MessageStatus;
  type?: MessageType;
  mediaUrl?: string;
  fileName?: string;
  fileSize?: number;
  reactions?: MessageReaction[];
  replyTo?: {
    id: string;
    text: string;
    sender: string;
  };
}

export interface ChatParticipant {
  id: string;
  name: string;
  avatar?: string;
  isOnline?: boolean;
  lastSeen?: Date;
}

export interface ChatConversation {
  id: string;
  participants: string[];
  participantDetails?: ChatParticipant[];
  messages: ChatMessage[];
  schoolId: string;
  isTerminated: boolean;
  unread?: number;
  isGroup?: boolean;
  groupName?: string;
  groupAvatar?: string;
  lastMessage?: string;
  lastMessageTime?: Date;
  isPinned?: boolean;
  isArchived?: boolean;
  mutedUntil?: Date;
}

export type FileSystemObjectType = 'folder' | 'file';

export interface FileSystemObject {
  id: string;
  name: string;
  type: FileSystemObjectType;
  size: number; // in KB
  modified: string;
  children?: FileSystemObject[];
  isDeleted?: boolean;
}

export interface Announcement extends Post {}

export interface AuditLogEntry {
  id: string;
  user: string;
  role: UserRole;
  action: string;
  timestamp: string;
  details: string;
}

export interface BrandingSettings {
  siteName: string;
  tagline: string;
  logoUrl: string | null;
  ministryLogoUrl: string | null;
}

export interface Notification {
    id: string;
    message: string;
    timestamp: string;
    isRead: boolean;
}

export interface Assignment {
    id: string;
    title: string;
    subject: string;
    dueDate: string;
    postedDate: string;
    description: string;
    submitted: boolean;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Tardy';

export interface AttendanceRecord {
    studentId: string;
    studentName: string;
    date: string;
    status: AttendanceStatus;
}

export interface ClassInfo {
    id: string;
    name: string; // e.g., "Grade 10A", "Form 3B"
    gradeLevel: string; // e.g., "Grade 10", "Form 3"
    studentCount: number;
}

export interface ClassStudent {
    id: string;
    name: string;
    rollNumber?: string;
}

export interface SubjectAttendanceSession {
    id: string;
    teacherId: string;
    teacherName: string;
    subject: string;
    classId: string;
    className: string;
    date: string;
    time: string;
    records: AttendanceRecord[];
    submittedAt?: string;
    schoolId: string;
}

export interface Payment {
    id: string;
    date: string;
    description: string;
    amount: number;
    status: 'Paid' | 'Due';
}

export interface TeacherScheduleEntry {
    id: string;
    day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
    time: string;
    subject: string;
    gradeLevel: string;
}

export interface StudentComplaint {
    id: string;
    studentId: string;
    studentName: string;
    category: 'Grades' | 'Bullying' | 'Teacher Conduct' | 'Other';
    complaint: string;
    timestamp: string;
    isResolved: boolean;
}

export interface AttendanceSubmission {
    id: string;
    teacherId: string;
    teacherName: string;
    date: string;
    submittedAt: string;
    records: AttendanceRecord[];
    schoolId: string;
}

export interface GradeSubmission {
  id: string;
  teacherId: string;
  teacherName: string;
  submittedAt: string;
  grades: Grade[];
  schoolId: string;
  gradingSchemaId: string; // which schema was applied when submitting
}

export type DeadlineType = 'Attendance' | 'Grades';

export interface ScannedTableRow {
  rowIndex: number;
  cells: string[]; // raw OCR text from each cell
}

export interface ScannedGradeSheet {
  id: string;
  scannedAt: string;
  scannedBy: string; // user id
  imageData: string; // base64
  detectedColumns: string[]; // header row
  rows: ScannedTableRow[];
}

export interface GradeImportMapping {
  scannedStudentName: string;
  matchedStudentId: string | null;
  matchedStudentName: string | null;
  confidence: number; // 0-1
  gradeValues: Record<string, number | null>; // categoryName -> score
  isManuallyVerified?: boolean;
}

export interface AttendanceImportMapping {
  scannedStudentName: string;
  matchedStudentId: string | null;
  matchedStudentName: string | null;
  confidence: number;
  status: AttendanceStatus | null;
  isManuallyVerified?: boolean;
}

export interface ImportSession {
  id: string;
  type: 'grades' | 'attendance';
  scannedSheet: ScannedGradeSheet;
  mappings: GradeImportMapping[] | AttendanceImportMapping[];
  subject?: string; // for grades
  date?: string; // for attendance
  classId?: string;
  gradingSchemaId?: string; // for grades
}

export interface SubmissionDeadline {
    id: string;
    type: DeadlineType;
    title: string;
    deadline: string;
    description?: string;
    schoolId?: string; // Optional for school-specific deadlines
    createdBy: string;
    createdAt: string;
}

export type PublicationType = 'Grades' | 'Attendance';

export interface PublicationRecord {
    id: string;
    type: PublicationType;
    schoolId?: string; // If undefined, it's a global publication
    publishedBy: string;
    publishedByRole: UserRole;
    publishedAt: string;
    period?: string; // e.g., 'Q1 2025', 'January 2025'
    affectedStudents?: number;
    notes?: string;
}

export interface PublicationStatus {
    isPublished: boolean;
    publishedAt?: string;
    publishedBy?: string;
    schoolId?: string;
}

export interface ImpersonationSession {
    originalUser: SystemUser; // The Super Admin who initiated impersonation
    impersonatedUser: SystemUser; // The user being impersonated
    startedAt: string;
    purpose?: string; // Optional reason for impersonation (audit trail)
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  topic?: string;
  points?: number;
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  questions: QuizQuestion[];
  timeLimit?: number; // in seconds
  passingScore?: number; // percentage
  createdAt: string;
  createdBy?: string; // 'AI' or teacher name
}

export interface QuizSession {
  id: string;
  quizId: string;
  studentId: string;
  studentName: string;
  startedAt: string;
  completedAt?: string;
  answers: { questionId: string; selectedIndex: number; isCorrect: boolean; timeSpent: number }[];
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number; // total time in seconds
  percentage: number;
}

export interface QuizResult {
  sessionId: string;
  studentId: string;
  studentName: string;
  quizTitle: string;
  subject: string;
  score: number;
  percentage: number;
  completedAt: string;
  rank?: number;
}

export interface MultiplayerQuizRoom {
  id: string;
  quizId: string;
  quizTitle: string;
  subject: string;
  hostId: string;
  hostName: string;
  players: MultiplayerPlayer[];
  maxPlayers: number;
  status: 'waiting' | 'in-progress' | 'completed';
  currentQuestionIndex: number;
  startedAt?: string;
  completedAt?: string;
}

export interface MultiplayerPlayer {
  id: string;
  name: string;
  score: number;
  correctAnswers: number;
  isReady: boolean;
  isHost: boolean;
  avatar?: string;
}

export interface DailyQuizChallenge {
  id: string;
  date: string;
  subject: string;
  quizId: string;
  participantCount: number;
  topScore: number;
  completed: boolean;
}

export interface StudentQuizStats {
  studentId: string;
  totalQuizzesTaken: number;
  averageScore: number;
  strongestSubject: string;
  weakestSubject: string;
  totalTimeSpent: number; // in minutes
  currentStreak: number; // days
  bestStreak: number;
  subjectStats: { [subject: string]: { quizzesTaken: number; averageScore: number; bestScore: number } };
}

export interface AIAssignmentSession {
  id: string;
  studentId: string;
  subject: string;
  topic: string;
  question: string;
  studentAnswer?: string;
  aiHints: string[];
  aiExplanation?: string;
  startedAt: string;
  completedAt?: string;
  helpfulnessRating?: number;
}

export type SortDirection = 'ascending' | 'descending';

export interface SortConfig<T> {
  key: keyof T;
  direction: SortDirection;
}

// ==================== VOTING SYSTEM ====================

export enum ElectionStatus {
  Draft = 'Draft',
  Active = 'Active',
  Closed = 'Closed',
  ResultsPublished = 'Results Published',
}

export enum VotingPositionType {
  President = 'President',
  VicePresident = 'Vice President',
  Secretary = 'Secretary',
  Treasurer = 'Treasurer',
  Speaker = 'Speaker',
  SportsSecretary = 'Sports Secretary',
  CulturalSecretary = 'Cultural Secretary',
  ClassRepresentative = 'Class Representative',
  Prefect = 'Prefect',
  HeadBoy = 'Head Boy',
  HeadGirl = 'Head Girl',
  Custom = 'Custom',
}

export interface VotingPosition {
  id: string;
  type: VotingPositionType;
  customName?: string; // For custom positions
  description?: string;
  maxWinners: number; // Usually 1, but can be more for positions like prefects
  displayOrder: number; // Order in which positions appear
}

export interface Candidate {
  id: string;
  studentId: string;
  studentName: string;
  studentClass: string;
  position: VotingPosition;
  positionId: string;
  photo?: string; // Base64 or URL
  bio?: string; // Short biography
  manifesto?: string; // Campaign manifesto/promises
  achievements?: string[]; // List of achievements
  slogan?: string; // Campaign slogan
  nominatedBy?: string; // Who nominated them
  approved: boolean; // Admin approval status
  votesReceived: number; // Real-time vote count
  createdAt: string;
  updatedAt?: string;
}

export interface Vote {
  id: string;
  electionId: string;
  voterId: string; // Student ID
  voterName: string;
  candidateId: string;
  positionId: string;
  timestamp: string;
  ipAddress?: string; // For audit trail
  deviceInfo?: string; // Browser/device info
}

export interface Election {
  id: string;
  title: string;
  description: string;
  schoolId: string; // Which school this election belongs to
  schoolName: string;
  status: ElectionStatus;
  positions: VotingPosition[];
  candidates: Candidate[];
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  eligibleGrades?: string[]; // Which grades can vote (empty = all)
  allowRevote: boolean; // Can students change their vote?
  showLiveResults: boolean; // Show results during voting?
  requireApproval: boolean; // Require admin approval for candidates?
  anonymousVoting: boolean; // Hide voter identity in results?
  createdBy: string; // Admin user ID
  createdByName: string;
  createdAt: string;
  updatedAt?: string;
  publishedAt?: string; // When results were published
  totalVotes: number;
  totalVoters: number; // Unique voters
  eligibleVoters: number; // Total students who can vote
  turnoutPercentage: number;
}

export interface VotingResults {
  electionId: string;
  positionResults: PositionResult[];
  totalVotes: number;
  totalVoters: number;
  eligibleVoters: number;
  turnoutPercentage: number;
  generatedAt: string;
}

export interface PositionResult {
  position: VotingPosition;
  candidates: CandidateResult[];
  totalVotes: number;
  winner?: CandidateResult; // Null if tie or no votes
  winners?: CandidateResult[]; // For positions with multiple winners
  isTie: boolean;
}

export interface CandidateResult {
  candidate: Candidate;
  votes: number;
  percentage: number;
  rank: number;
  isWinner: boolean;
}

export interface VoterRecord {
  voterId: string;
  voterName: string;
  voterClass: string;
  hasVoted: boolean;
  votedAt?: string;
  votedPositions: string[]; // Position IDs they voted for
}

export interface ElectionStatistics {
  electionId: string;
  totalCandidates: number;
  totalPositions: number;
  votesByPosition: { [positionId: string]: number };
  votesByGrade: { [grade: string]: number };
  votesByTime: { [hour: string]: number }; // Voting pattern by hour
  peakVotingTime: string;
  averageVotesPerCandidate: number;
  mostCompetitivePosition: string; // Position with most candidates
  leastCompetitivePosition: string;
}

export interface CandidateNomination {
  id: string;
  studentId: string;
  studentName: string;
  positionId: string;
  positionName: string;
  reason: string; // Why they want to run
  endorsements?: string[]; // Student IDs who endorse
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  rejectionReason?: string;
}

// ==================== QUIZ MANAGEMENT SYSTEM ====================

export interface QuizCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string; // Emoji or icon identifier
  color?: string; // Color theme for UI
  subjectArea: string; // e.g., 'Mathematics', 'Science', 'Literature'
  gradeLevel?: string; // Optional grade restriction
  isActive: boolean;
  createdBy: string;
  createdByName: string;
  createdAt: string;
  updatedAt?: string;
  quizCount?: number; // Number of quizzes in this category
  schoolId?: string; // If undefined, it's global for all schools
}

export interface QuizDocument {
  id: string;
  title: string;
  description?: string;
  category: string; // Category ID
  categoryName?: string;
  fileName: string;
  fileType: 'pdf' | 'docx' | 'txt' | 'md'; // Supported document types
  fileSize: number; // in bytes
  content?: string; // Extracted text content
  uploadedBy: string;
  uploadedByName: string;
  uploadedByRole: UserRole;
  uploadedAt: string;
  schoolId?: string; // If undefined, available to all schools
  isProcessed: boolean; // Has AI extracted questions?
  questionCount?: number; // Number of questions extracted
  subjects: string[]; // Detected subjects in document
  gradeLevel?: string;
  tags?: string[];
  lastUsed?: string;
  usageCount?: number;
}

export interface ExtractedQuestion extends QuizQuestion {
  documentId: string;
  documentTitle: string;
  extractedAt: string;
  confidence?: number; // AI confidence score 0-100
  isReviewed: boolean;
  isApproved: boolean;
  reviewedBy?: string;
  reviewedAt?: string;
  pageNumber?: number;
  context?: string; // Surrounding text for context
}

export interface QuizTemplate {
  id: string;
  name: string;
  description?: string;
  categoryId: string;
  questionCount: number;
  timeLimit: number; // seconds
  passingScore: number; // percentage
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed';
  includeExplanations: boolean;
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  createdBy: string;
  createdAt: string;
  schoolId?: string;
}

export interface QuizLeaderboard {
  id: string;
  type: 'global' | 'school' | 'grade' | 'subject';
  scope?: string; // School ID, grade level, or subject
  period: 'daily' | 'weekly' | 'monthly' | 'all-time';
  entries: LeaderboardEntry[];
  updatedAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  studentName: string;
  studentClass?: string;
  schoolName?: string;
  totalQuizzes: number;
  averageScore: number;
  totalPoints: number;
  streak: number;
  badges?: string[];
  lastActive: string;
}

export interface StudentBadge {
  id: string;
  name: string;
  description: string;
  icon: string; // Emoji or icon identifier
  category: 'achievement' | 'streak' | 'mastery' | 'special';
  requirement: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earnedAt?: string;
}

export interface QuizAnalytics {
  studentId: string;
  totalQuizzesTaken: number;
  totalQuestionsAnswered: number;
  overallAccuracy: number;
  averageTimePerQuestion: number; // seconds
  categoryPerformance: CategoryPerformance[];
  difficultyPerformance: { [key: string]: number }; // easy/medium/hard percentages
  recentActivity: RecentQuizActivity[];
  recommendations: string[];
  weakTopics: string[];
  strongTopics: string[];
  improvementRate: number; // percentage improvement over time
  studyTimeTotal: number; // minutes
  lastUpdated: string;
}

export interface CategoryPerformance {
  categoryId: string;
  categoryName: string;
  quizzesTaken: number;
  averageScore: number;
  bestScore: number;
  lastAttempt?: string;
  trend: 'improving' | 'stable' | 'declining';
}

export interface RecentQuizActivity {
  quizId: string;
  quizTitle: string;
  subject: string;
  score: number;
  percentage: number;
  completedAt: string;
  timeSpent: number;
}

export interface QuizRecommendation {
  quizId: string;
  title: string;
  category: string;
  reason: string;
  difficulty: string;
  estimatedTime: number; // minutes
  priority: 'high' | 'medium' | 'low';
}

export interface AIQuizGenerationRequest {
  documentId: string;
  categoryId: string;
  questionCount: number;
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed';
  includeExplanations: boolean;
  focusTopics?: string[];
  gradeLevel?: string;
}

export interface AIQuizGenerationResult {
  requestId: string;
  documentId: string;
  questions: ExtractedQuestion[];
  totalExtracted: number;
  processingTime: number; // milliseconds
  status: 'success' | 'partial' | 'failed';
  errors?: string[];
  generatedAt: string;
}

export interface QuizSchedule {
  id: string;
  title: string;
  quizId: string;
  categoryId: string;
  scheduledFor: string; // ISO date
  targetStudents: string[]; // Student IDs or 'all'
  targetGrades?: string[];
  isRecurring: boolean;
  recurrencePattern?: 'daily' | 'weekly' | 'monthly';
  createdBy: string;
  createdAt: string;
  schoolId?: string;
  notificationSent: boolean;
}

// ==================== ADVANCED AI INTEGRATION ====================

// Voice-to-Text Integration
export interface VoiceRecognitionSession {
  id: string;
  studentId: string;
  startedAt: string;
  endedAt?: string;
  recognizedText: string;
  confidence: number;
  language: string;
  isProcessing: boolean;
}

// Enhanced Image-to-Text
export interface ImageScanResult {
  id: string;
  imageData: string; // base64
  recognizedText: string;
  confidence: number;
  detectedElements: {
    type: 'equation' | 'text' | 'diagram' | 'table';
    bounds: { x: number; y: number; width: number; height: number };
    content: string;
    confidence: number;
  }[];
  processingTime: number;
  language?: string;
  scannedAt: string;
  scannedBy: string;
}

// Multi-language Support
export interface LanguageDetectionResult {
  language: string;
  confidence: number;
  alternatives: { language: string; confidence: number }[];
}

export interface TranslationRequest {
  text: string;
  sourceLanguage: string;
  targetLanguage: string;
}

export interface TranslationResult {
  originalText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  confidence: number;
}

// Personalized Learning Paths
export interface LearningPath {
  id: string;
  studentId: string;
  subject: string;
  currentLevel: string;
  targetLevel: string;
  milestones: LearningMilestone[];
  recommendedActivities: LearningActivity[];
  estimatedCompletionTime: number; // in days
  progress: number; // 0-100
  createdAt: string;
  updatedAt: string;
  generatedBy: 'AI' | string; // AI or teacher ID
}

export interface LearningMilestone {
  id: string;
  title: string;
  description: string;
  skills: string[];
  requiredScore: number; // minimum percentage to pass
  isCompleted: boolean;
  completedAt?: string;
  resources: LearningResource[];
}

export interface LearningActivity {
  id: string;
  type: 'quiz' | 'assignment' | 'reading' | 'video' | 'practice';
  title: string;
  description: string;
  estimatedTime: number; // in minutes
  difficulty: 'easy' | 'medium' | 'hard';
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  completed: boolean;
  score?: number;
}

export interface LearningResource {
  id: string;
  title: string;
  type: 'document' | 'video' | 'link' | 'interactive';
  url?: string;
  description?: string;
  duration?: number;
}

// Early Warning System
export interface StudentRiskAlert {
  id: string;
  studentId: string;
  studentName: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  riskFactors: RiskFactor[];
  recommendations: string[];
  detectedAt: string;
  isActive: boolean;
  resolvedAt?: string;
  resolvedBy?: string;
  notes?: string;
}

export interface RiskFactor {
  type: 'academic' | 'attendance' | 'behavioral' | 'engagement' | 'social';
  description: string;
  severity: number; // 1-10
  trend: 'improving' | 'stable' | 'declining';
  dataPoints: string[];
}

// Automated Report Card Comments
export interface ReportCardComment {
  id: string;
  studentId: string;
  subject: string;
  gradingPeriod: string;
  comment: string;
  tone: 'positive' | 'neutral' | 'constructive';
  areas: {
    strengths: string[];
    improvements: string[];
    recommendations: string[];
  };
  generatedAt: string;
  reviewedBy?: string;
  approved: boolean;
  isCustomized: boolean;
}

// Behavior Pattern Analysis
export interface BehaviorPattern {
  id: string;
  studentId: string;
  patternType: 'attendance' | 'engagement' | 'submission' | 'performance' | 'social';
  description: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'occasional';
  trend: 'increasing' | 'decreasing' | 'stable' | 'cyclical';
  confidence: number;
  severity: 'positive' | 'neutral' | 'concerning' | 'critical';
  detectedAt: string;
  dataRange: {
    startDate: string;
    endDate: string;
  };
  metrics: {
    [key: string]: number;
  };
  correlations: {
    factor: string;
    strength: number; // -1 to 1
  }[];
}

export interface BehaviorInsight {
  id: string;
  studentId: string;
  insight: string;
  category: 'academic' | 'social' | 'emotional' | 'behavioral';
  actionable: boolean;
  priority: 'low' | 'medium' | 'high';
  suggestedActions: string[];
  supportingData: string[];
  generatedAt: string;
}

// Plagiarism Detection
export interface PlagiarismCheck {
  id: string;
  assignmentId: string;
  studentId: string;
  submissionText: string;
  overallSimilarity: number; // 0-100
  aiGeneratedProbability: number; // 0-100
  sources: PlagiarismSource[];
  status: 'clean' | 'low_risk' | 'medium_risk' | 'high_risk' | 'suspicious';
  checkedAt: string;
  processingTime: number;
}

export interface PlagiarismSource {
  id: string;
  title: string;
  url?: string;
  type: 'web' | 'academic' | 'student_work' | 'ai_generated';
  similarity: number;
  matchedText: string;
  context: string;
}

// AI Insights Dashboard
export interface AIInsightSummary {
  schoolId: string;
  generatedAt: string;
  riskAlerts: {
    total: number;
    byLevel: { [level: string]: number };
    newToday: number;
  };
  behaviorInsights: {
    total: number;
    actionable: number;
    byCategory: { [category: string]: number };
  };
  learningPaths: {
    total: number;
    completed: number;
    averageProgress: number;
  };
  plagiarismChecks: {
    total: number;
    flagged: number;
    averageSimilarity: number;
  };
  recommendations: string[];
}

// Enhanced AI Tutor with Voice/Image Support
export interface AITutorSession extends AIAssignmentSession {
  hasVoiceInput: boolean;
  hasImageInput: boolean;
  voiceRecognitions: VoiceRecognitionSession[];
  imageScanResults: ImageScanResult[];
  detectedLanguage?: string;
  translations: TranslationResult[];
  adaptiveResponses: AIAdaptiveResponse[];
}

export interface AIAdaptiveResponse {
  id: string;
  response: string;
  adaptedFor: {
    learningStyle?: 'visual' | 'auditory' | 'kinesthetic' | 'reading';
    difficultyLevel?: 'beginner' | 'intermediate' | 'advanced';
    language?: string;
    previousInteractions?: number;
  };
  effectiveness?: number; // 0-100, based on student feedback
}

// ==================== ADVANCED GRADE MANAGEMENT ====================

// Weighted Grade Calculator with Custom Formulas
export interface WeightedGradeFormula {
  id: string;
  name: string;
  description: string;
  formula: string; // JavaScript expression with variables
  variables: FormulaVariable[];
  createdBy: string;
  createdAt: string;
  isDefault: boolean;
  schoolId?: string;
}

export interface FormulaVariable {
  name: string;
  description: string;
  type: 'category' | 'assignment' | 'constant' | 'function';
  defaultValue?: number;
  required: boolean;
}

export interface WeightedGradeCalculation {
  id: string;
  studentId: string;
  subject: string;
  formulaId: string;
  categoryWeights: { [categoryId: string]: number };
  assignmentScores: { [assignmentId: string]: number };
  calculatedGrade: number;
  breakdown: GradeBreakdown[];
  calculatedAt: string;
  gradingPeriod: string;
}

export interface GradeBreakdown {
  categoryId: string;
  categoryName: string;
  weight: number;
  rawScore: number;
  weightedScore: number;
  assignments: {
    id: string;
    name: string;
    score: number;
    maxPoints: number;
    weight: number;
  }[];
}

// Standards-Based Grading (Mastery-Based)
export interface LearningStandard {
  id: string;
  code: string; // e.g., "CCSS.MATH.3.OA.1"
  title: string;
  description: string;
  subject: string;
  gradeLevel: string;
  domain?: string; // Subject area domain
  cluster?: string; // Sub-domain cluster
  parentStandardId?: string; // For hierarchical standards
  subStandards?: string[]; // Child standard IDs
  assessmentCriteria: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface StandardsProficiencyLevel {
  id: string;
  name: string;
  description: string;
  numericValue: number; // 1-4 typically
  color: string;
  icon: string;
  requiresIntervention: boolean;
}

export interface StandardsGradeEntry {
  id: string;
  studentId: string;
  standardId: string;
  proficiencyLevel: number; // 1-4
  evidenceType: 'assessment' | 'observation' | 'project' | 'discussion';
  evidenceDescription: string;
  assessmentDate: string;
  teacherId: string;
  notes?: string;
  isReassessment: boolean;
  previousAttempts?: StandardsGradeEntry[];
}

export interface StandardsReport {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  gradingPeriod: string;
  standardsProgress: StandardProgress[];
  overallProficiency: number;
  masteryCount: number;
  developingCount: number;
  needsImprovementCount: number;
  generatedAt: string;
}

export interface StandardProgress {
  standard: LearningStandard;
  currentProficiency: number;
  trend: 'improving' | 'stable' | 'declining';
  attempts: StandardsGradeEntry[];
  masteryDate?: string;
  nextSteps: string[];
}

// Grade Curves and Statistical Analysis
export interface GradeCurve {
  id: string;
  name: string;
  type: 'linear' | 'exponential' | 'logarithmic' | 'normal' | 'custom';
  parameters: { [key: string]: number };
  description: string;
  formula?: string; // For custom curves
  createdBy: string;
  createdAt: string;
}

export interface StatisticalAnalysis {
  id: string;
  classId: string;
  subject: string;
  assessmentId?: string; // Specific assessment or overall
  gradingPeriod: string;
  statistics: {
    mean: number;
    median: number;
    mode: number[];
    standardDeviation: number;
    variance: number;
    range: number;
    quartiles: {
      q1: number;
      q2: number;
      q3: number;
    };
    percentiles: { [percentile: number]: number };
    skewness: number;
    kurtosis: number;
  };
  distribution: {
    intervals: { min: number; max: number; count: number }[];
    normalityTest: {
      isNormal: boolean;
      pValue: number;
      testStatistic: number;
    };
  };
  outliers: {
    studentId: string;
    score: number;
    zScore: number;
  }[];
  generatedAt: string;
}

export interface CurveApplication {
  id: string;
  classId: string;
  assessmentId: string;
  curveId: string;
  originalScores: { [studentId: string]: number };
  adjustedScores: { [studentId: string]: number };
  appliedBy: string;
  appliedAt: string;
  reason: string;
  isReversible: boolean;
}

// Historical Grade Comparison
export interface GradeHistoryEntry {
  id: string;
  studentId: string;
  subject: string;
  gradingPeriod: string;
  academicYear: string;
  finalGrade: number;
  letterGrade?: string;
  gpa?: number;
  categoryBreakdown: { [category: string]: number };
  teacherId: string;
  teacherName: string;
  recordedAt: string;
}

export interface HistoricalComparison {
  id: string;
  studentId: string;
  subject: string;
  comparisonType: 'year_over_year' | 'period_over_period' | 'teacher_comparison' | 'cohort_comparison';
  timeframe: {
    startPeriod: string;
    endPeriod: string;
  };
  metrics: {
    averageGrade: number;
    trend: 'improving' | 'stable' | 'declining';
    trendStrength: number; // -1 to 1
    volatility: number; // Standard deviation of grades
    bestPeriod: {
      period: string;
      grade: number;
    };
    worstPeriod: {
      period: string;
      grade: number;
    };
    improvement: number; // Percentage change
  };
  dataPoints: {
    period: string;
    grade: number;
    rank?: number;
    percentile?: number;
  }[];
  generatedAt: string;
}

export interface CohortAnalysis {
  id: string;
  cohortId: string;
  cohortName: string;
  subject: string;
  gradingPeriod: string;
  studentCount: number;
  gradeDistribution: {
    range: string; // e.g., "90-100"
    count: number;
    percentage: number;
    students: string[];
  }[];
  topPerformers: {
    studentId: string;
    studentName: string;
    grade: number;
    rank: number;
  }[];
  strugglingStudents: {
    studentId: string;
    studentName: string;
    grade: number;
    rank: number;
    interventionNeeded: boolean;
  }[];
  generatedAt: string;
}

// Parent-Teacher Conference Scheduling
export interface ConferenceSchedulingRule {
  id: string;
  name: string;
  description: string;
  trigger: {
    type: 'grade_threshold' | 'grade_drop' | 'attendance' | 'behavior' | 'custom';
    condition: string; // e.g., "grade < 70", "grade_drop > 15"
    subjects?: string[];
    gradingPeriod?: string;
  };
  action: {
    priority: 'low' | 'medium' | 'high' | 'urgent';
    autoSchedule: boolean;
    notificationTemplate: string;
    suggestedDuration: number; // in minutes
    requiredAttendees: ('parent' | 'student' | 'counselor' | 'principal')[];
  };
  isActive: boolean;
  createdBy: string;
  createdAt: string;
  schoolId?: string;
}

export interface ConferenceRequest {
  id: string;
  studentId: string;
  studentName: string;
  parentId: string;
  parentName: string;
  teacherId: string;
  teacherName: string;
  subject?: string;
  requestType: 'automatic' | 'parent_requested' | 'teacher_requested' | 'admin_requested';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  reason: string;
  trigger?: {
    ruleId: string;
    triggerData: any;
  };
  status: 'pending' | 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  requestedTimeSlots: string[]; // Preferred time slots
  scheduledSlot?: ConferenceSlot;
  createdAt: string;
  updatedAt?: string;
}

export interface ConferenceSlot {
  id: string;
  teacherId: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number; // in minutes
  isAvailable: boolean;
  conferenceId?: string;
  notes?: string;
  location?: string;
  meetingType: 'in_person' | 'virtual' | 'phone';
  meetingLink?: string; // For virtual meetings
}

export interface Conference {
  id: string;
  requestId: string;
  studentId: string;
  studentName: string;
  parentId: string;
  parentName: string;
  teacherId: string;
  teacherName: string;
  subject?: string;
  slot: ConferenceSlot;
  attendees: {
    type: 'parent' | 'student' | 'teacher' | 'counselor' | 'principal';
    id: string;
    name: string;
    confirmed: boolean;
  }[];
  agenda: ConferenceAgendaItem[];
  outcomes?: ConferenceOutcome[];
  followUpActions?: string[];
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
  notes?: string;
  createdAt: string;
  completedAt?: string;
}

export interface ConferenceAgendaItem {
  id: string;
  topic: string;
  description?: string;
  timeAllocation: number; // in minutes
  priority: 'high' | 'medium' | 'low';
  materials?: string[]; // File references or URLs
  discussionPoints: string[];
}

export interface ConferenceOutcome {
  id: string;
  topic: string;
  outcome: string;
  actionItems: {
    description: string;
    assignedTo: string;
    dueDate?: string;
    status: 'pending' | 'in_progress' | 'completed';
  }[];
  followUpRequired: boolean;
  followUpDate?: string;
}

// Grade Analytics and Reporting
export interface GradeAnalyticsSummary {
  id: string;
  classId: string;
  subject: string;
  gradingPeriod: string;
  teacherId: string;
  analytics: {
    classAverage: number;
    gradeDistribution: { [letterGrade: string]: number };
    passingRate: number;
    improvementRate: number; // Percentage of students improving
    atRiskStudents: number;
    highPerformers: number;
    standardsBasedMetrics?: {
      masteryRate: number;
      proficientRate: number;
      needsSupportRate: number;
    };
  };
  trends: {
    periodComparison: {
      previousPeriod: string;
      averageChange: number;
      improvingStudents: number;
      decliningStudents: number;
    };
    historicalTrend: 'improving' | 'stable' | 'declining';
  };
  recommendations: string[];
  generatedAt: string;
}
