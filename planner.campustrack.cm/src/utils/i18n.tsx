import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import type { Language } from '@/src/lib/locale';
import { STORAGE_KEY, getStoredLanguage } from '@/src/lib/locale';

const translations = {
  en: {
    // General
    appName: (import.meta as any).env.VITE_APP_NAME,
    dashboard: 'Dashboard',
    departments: 'Departments',
    classes: 'Classes',
    teachers: 'Teachers',
    users: 'Users',
    courses: 'UE (Courses)',
    courseClassCode: 'Course Class Code',
    rooms: 'Rooms',
    timetable: 'Timetable',
    timetables: 'Timetables',
    profile: 'My Profile',
    settings: 'Settings',
    search: 'Search',
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    cancel: 'Cancel',
    actions: 'Actions',
    unknown: 'Unknown',
    logout: 'Logout',
    retry: 'Retry',
    loadError: 'Failed to load data. Please try again.',
    noResults: 'No results found',
    export: 'Export',
    exportPDF: 'Export PDF',
    exportExcel: 'Export Excel',
    confirmDelete: 'Confirm Deletion',
    confirmDeleteShift: 'Are you sure you want to delete this shift?',
    confirmDeleteDepartment:
      'Are you sure you want to delete this department? All associated classes and schedules may be affected.',
    confirmDeleteClass:
      'Are you sure you want to delete this Filière? All associated schedules may be affected.',
    confirmDeleteTeacher:
      'Are you sure you want to delete this teacher? All associated schedules will be affected.',
    deleteCourseMessage:
      'Are you sure you want to delete this UE? This will free up the time slot and room.',

    // Login
    welcomeBack: 'Welcome Back',
    loginSubtitle: 'Sign in to access your university dashboard',
    email: 'Email Address',
    password: 'Password',
    signIn: 'Sign In',
    loginAsAdmin: 'Login as Admin',
    loginAsHod: 'Login as Head of Dept.',
    adminRole: 'Administrator',
    hodRole: 'Head of Department',

    // Demo mode
    demoMode: 'Demo Mode',
    demoModeDescription: 'Control passwordless demo login for each role.',
    demoModeTitle: 'Demo access',
    enableDemoMode: 'Enable demo mode',
    demoModeHint: 'When enabled, users can sign in without a password using the accounts below.',
    demoAccounts: 'Demo accounts',
    demoAccountsDescription: 'One account per role is offered on the login page.',
    demoAccountsEmpty: 'No demo account available.',

    // Billing / SMS / Admin
    billing: 'Billing',
    sms: 'SMS',
    adminConsole: 'Admin Console',

    // Profile
    profileDetails: 'Profile Details',
    role: 'Role',
    managedDept: 'Managed Department',
    accountSettings: 'Account Settings',
    personalInfo: 'Personal Information',

    // Settings
    managementRules: 'Management Rules',
    generalSettings: 'General Settings',
    apiKeys: 'API Key',
    rulesDescription: 'Define the constraints and limits for scheduling and workload.',
    constraintSettings: 'Conflict Constraints',
    constraintDescription: 'Enable automated checks to prevent scheduling conflicts.',
    maxWeeklyHours: 'Max Hours per Teacher (Weekly)',
    maxConsecutiveHours: 'Max Consecutive Hours',
    maxDailyHoursTeacher: 'Max Hours per Teacher (Daily)',
    maxDailyHoursClass: 'Max Hours per Filière (Daily)',
    settingsSaved: 'Settings saved successfully.',
    enableRoomConflict: 'Prevent Double Booking Rooms',
    enableTeacherConflict: 'Prevent Teacher Conflicts',
    enableGroupConflict: 'Prevent Filière Conflicts',
    smsNexah: 'SMS Nexah API',
    senderId: 'Sender ID',
    smsBalance: 'SMS Balance',
    apiKey: 'API Key',

    // Conflicts
    conflictError: 'Scheduling Conflict',
    conflictRoomMsg: 'The selected room is already occupied at this time.',
    conflictTeacherMsg: 'The selected teacher is already teaching at this time.',
    conflictGroupMsg: 'The selected Filière already has a UE at this time.',
    shiftMaxDuration: 'Maximum shift duration is 4 hours',
    shiftLunchBreak: 'No shift allowed between 12:00 and 13:00',
    shiftInvalidMinutes: 'Minutes must always be 00',

    // Dashboard
    totalTeachers: 'Total Teachers',
    activeCourses: 'Active UEs',
    conflictsDetected: 'Conflicts Detected',
    aiInsights: 'AI Insights',
    analyzing: 'Analyzing...',
    generateReport: 'Generate Report',
    deptDistribution: 'Department Distribution',
    coursesPerDept: 'UEs per Department',
    smartAnalysis: 'Gemini Smart Analysis',
    execSummary: 'Executive Summary',
    suggestedOptimizations: 'Suggested Optimizations',

    // Teachers
    addTeacher: 'Add Teacher',
    editTeacher: 'Edit Teacher',
    newTeacher: 'New Teacher',
    searchTeachers: 'Search teachers...',
    fullName: 'Full Name',
    schoolCode: 'School code',
    schoolCodeHelp: 'Ask your school administration for it.',
    schoolCodeLabel: 'School code for staff and student sign-up',
    schoolCodeShare:
      'Share it with your staff and students: they enter it when creating their account.',
    department: 'Department',
    colorTag: 'Color Tag',
    speciality: 'speciality',
    teacherDetails: 'Teacher Details',
    weeklyHours: 'Weekly Workload',
    assignedClasses: 'Assigned Filières',
    totalSessions: 'Total Sessions',
    teachingSchedule: 'Teaching Schedule',
    noClassesAssigned: 'No UEs assigned yet.',
    phoneNumber: 'Phone Number',
    address: 'Address',
    bio: 'Biography / Brief Presentation',
    aboutTeacher: 'About',

    // Users
    addUser: 'Add User',
    createAccount: 'Create Account',
    noAccount: 'No account yet?',
    haveAccount: 'Already have an account?',
    confirmPassword: 'Confirm password',
    requestedRole: 'Requested role',
    selectRequestedRole: 'Select a role...',
    roleProfesseur: 'Teacher',
    roleEtudiant: 'Student',
    rolePersonnel: 'Administrative staff',
    roleResponsable: 'Department head',
    registering: 'Creating account...',
    accountPending: 'Account created. An administrator must validate it before you can sign in.',
    pendingApprovalsEmpty: 'No pending accounts.',
    requested: 'Requested role',
    rejectAccount: 'Reject',
    deactivateUser: 'Suspend',
    reactivateUser: 'Reactivate',
    deactivated: 'Suspended',
    accountPendingLogin: 'Your account is pending validation by an administrator.',
    editUser: 'Edit User',
    newUser: 'New User',
    searchUsers: 'Search users...',
    selectRole: 'Select Role',
    selectDept: 'Select Department',

    // Departments
    addDepartment: 'Add Department',
    editDepartment: 'Edit Department',
    newDepartment: 'New Department',
    searchDepartments: 'Search departments...',
    deptName: 'Department Name',
    deptCode: 'Department Code',
    headOfDept: 'Head of Department',
    selectTeacher: 'Select a teacher...',

    // Classes (Student Groups -> Filières)
    addClass: 'Add Filière',
    editClass: 'Edit Filière',
    newClass: 'New Filière',
    searchClasses: 'Search Filières...',
    classDisplayName: 'Nom de la Filière',
    classCode: 'Code Filière (ex: GL1)',
    major: 'Spécialité',
    level: 'Niveau',
    numStudents: "Nombre d'Étudiants",
    students: 'Étudiants',
    // selectDept removed to fix duplicate key error

    // Courses -> UEs
    addCourse: 'Add UE',
    editCourse: 'Modifier UE',
    newCourse: 'Nouvelle UE',
    searchCourses: 'Rechercher UE...',
    courseName: 'Intitulé UE',
    courseCode: 'Code UE',
    courseSubject: 'Sujet UE',
    selectClass: 'Sélectionner une Filière',
    schedule: 'Horaire',
    day: 'Jour',
    timeSlot: 'Créneau',

    // Rooms
    addRoom: 'Ajouter Salle',
    editRoom: 'Modifier Salle',
    newRoom: 'Nouvelle Salle',
    searchRooms: 'Rechercher salles...',
    roomName: 'Nom de la Salle',
    capacity: 'Capacité',
    type: 'Type',
    building: 'Bâtiment / Lieu',
    selectRoom: 'Sélectionner une salle',

    // Timetable Periods
    history: 'Historique',
    createPeriod: 'Créer Emploi du Temps',
    newPeriod: 'Nouveau Emploi du Temps',
    periodName: 'Nom de la Période',
    description: 'Description',
    startDate: 'Date de Début',
    endDate: 'Date de Fin',
    activePeriod: 'Période Active',
    viewTimetable: "Voir l'emploi du temps",
    selectPeriod: 'Sélectionner une période',
    periodCreated: 'Période créée avec succès.',
    noPeriods: 'Aucune période créée pour le moment.',

    // Timetable
    activeSchedule: 'Active Schedule',
    academicYear: 'Academic Year',
    allDepts: 'All Departments',
    allMajors: 'All Majors',
    allClasses: 'All Classes',
    addSchedule: 'Schedule a class',
    timeDay: 'Time / Day',
    viewStandard: 'Standard View',
    viewGlobal: 'Global View',
    shifts: 'Shifts',
    generate: 'Generate',
    detectConflicts: 'Detect Conflicts',
    optimize: 'Optimize',
    dailyHours: 'Daily Hours',
    noConflicts: 'No conflicts detected',

    // Students
    addStudent: 'Add Student',
    editStudent: 'Edit Student',
    newStudent: 'New Student',
    searchStudents: 'Search students...',
    firstName: 'First Name',
    lastName: 'Last Name',
    matricule: 'Matricule',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    other: 'Other',
    class: 'Class',
    targetClass: 'Target Class',
    status: 'Status',
    active: 'Active',
    inactive: 'Inactive',
    noStudentsFound: 'No students found',
    moveStudentToClass: 'Move student to class',
    movingStudent: 'Moving student',
    move: 'Move',

    // Blockings
    addBlocking: 'Add Blocking',
    editBlocking: 'Edit Blocking',
    newBlocking: 'New Blocking',
    searchBlockings: 'Search blockings...',
    blockingType: 'Blocking Type',
    maintenance: 'Maintenance',
    event: 'Event',
    holiday: 'Holiday',
    absence: 'Absence',
    vacation: 'Vacation',
    training: 'Training',
    medical: 'Medical',
    reason: 'Reason',
    startDateTime: 'Start Date/Time',
    endDateTime: 'End Date/Time',
    isRecurring: 'Recurring',
    noBlockingsFound: 'No blockings found',
    allRooms: 'All Rooms',
    allTeachers: 'All Teachers',
    allStatuses: 'All Statuses',
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    approve: 'Approve',
    reject: 'Reject',
    submit: 'Submit',
    rejectionReason: 'Rejection Reason',
    optional: 'Optional',
    rejectingBlockingFor: 'Rejecting blocking for',
    pendingApprovals: 'Pending Approvals',
    more: 'more',

    // RBAC
    rolesAndPermissions: 'Roles & Permissions',
    manageRolesDescription: 'Manage roles and their associated permissions',
    addRole: 'Add Role',
    editRole: 'Edit Role',
    newRole: 'New Role',
    roleName: 'Role Name',
    guard: 'Guard',
    system: 'System',
    permissions: 'Permissions',
    noRolesFound: 'No roles found',
    managePermissions: 'Manage Permissions',
    savePermissions: 'Save Permissions',
    create: 'Create',

    // Dashboard additional
    lastUpdate: 'Last update',
    occupied: 'occupied',
    planningStats: 'Planning Statistics',
    completed: 'Completed',
    ongoing: 'Ongoing',
    canceled: 'Canceled',

    maxWeeklyHoursHint: 'Maximum teaching load per teacher per week.',
    maxConsecutiveHoursHint: 'Limit on back-to-back sessions without a break.',
    generalSettingsPlaceholder: 'General application settings will appear here.',
    apiKeyPlaceholder: 'Enter your API Key',
    maxChars: 'Max 11 characters',

    room: 'Room',
    course: 'Course',
    teacher: 'Teacher',

    errors: {
      generic: 'An error occurred. Please try again.',
      login: 'Login error',
      loginRetry: 'Login error. Please try again.',
    },

    passwordReset: {
      forgotLink: 'Forgot password?',
      forgotTitle: 'Forgot your password?',
      forgotSubtitle: 'Enter your account email: we will send you a link to choose a new password.',
      sendLink: 'Send the link',
      sending: 'Sending…',
      sentHint: 'Check your inbox (and spam folder). The link expires in 60 minutes.',
      resetTitle: 'Choose a new password',
      resetSubtitle: 'At least 8 characters.',
      newPassword: 'New password',
      submit: 'Save the new password',
      saving: 'Saving…',
      invalidLink: 'This link is incomplete. Request a new one.',
      requestNew: 'Request a new link',
      backToLogin: 'Back to sign in',
      passwordTooShort: 'The password must contain at least 8 characters',
      passwordsMismatch: 'Passwords do not match',
      emailInvalid: 'Invalid email format',
    },

    signup: {
      cta: 'Register my school',
      ctaHint: 'Your school does not have an account yet?',
      title: 'Create your school space',
      subtitle: 'Ready in 2 minutes. Start right away, pay by mobile money when you are ready.',
      schoolName: 'School name',
      adminName: 'Your full name',
      adminEmail: 'Your professional email',
      phone: 'Mobile money number',
      phoneHint: 'Used to pay your subscription (MTN / Orange).',
      choosePlan: 'Choose your plan',
      monthly: 'Monthly',
      annual: 'Annual',
      perMonth: '/ month',
      perYear: '/ year',
      featuresIncluded: 'features included',
      trialOnly: 'Free trial',
      trialHint: 'Start with the essentials, choose a plan later.',
      submit: 'Create my school space',
      submitWithPlan: 'Create my space and pay',
      submitting: 'Creating your space…',
      haveAccount: 'Already registered?',
      success: 'Welcome! Your school space is ready.',
      step1: 'Your school',
      step2: 'Your plan',
      step3: 'Payment',
    },

    toast: {
      created: '{label} created successfully',
      updated: '{label} updated successfully',
      deleted: '{label} deleted successfully',
      roomBlockingCreated: 'Room blocking created successfully',
      roomBlockingUpdated: 'Room blocking updated successfully',
      roomBlockingDeleted: 'Room blocking deleted successfully',
      teacherBlockingCreated: 'Teacher blocking created successfully',
      teacherBlockingUpdated: 'Teacher blocking updated successfully',
      teacherBlockingDeleted: 'Teacher blocking deleted successfully',
      teacherBlockingApproved: 'Teacher blocking approved successfully',
      teacherBlockingRejected: 'Teacher blocking rejected successfully',
      planningCreated: 'Planning created successfully',
      planningUpdated: 'Planning updated successfully',
      planningDeleted: 'Planning deleted successfully',
      shiftsGenerated: '{count} shifts generated.',
      timetableOptimized: 'Timetable optimized.',
      shiftCreated: 'Shift created successfully',
      shiftUpdated: 'Shift updated successfully',
      shiftDeleted: 'Shift deleted successfully',
      settingsUpdated: 'Settings updated successfully',
      smsConfigSaved: 'SMS configuration saved.',
      smsTestSent: 'Test SMS sent.',
      smsSent: 'SMS sent.',
      smsSendFailed: 'Failed to send SMS.',
      studentCreated: 'Student created successfully',
      studentUpdated: 'Student updated successfully',
      studentDeleted: 'Student deleted successfully',
      userCreated: 'User created successfully',
      userUpdated: 'User updated successfully',
      userDeleted: 'User deleted successfully',
      userApproved: 'Account approved successfully',
      userRejected: 'Account request rejected',
      userDeactivated: 'Account suspended: sessions revoked',
      tenantCreated: 'Tenant created.',
      packSaved: 'Pack saved.',
      packDeleted: 'Pack deleted.',
      gatewayConfigured: 'PayMe gateway configured.',
      tenantSuspended: 'Tenant suspended',
      tenantReactivated: 'Tenant reactivated',
      paymentInitiated: 'Payment initiated. Confirm the transaction on your phone.',
      paymentConfirmed: 'Payment confirmed: your plan is active.',
      paymentCancelled: 'Payment request cancelled.',
      paymentInitFailed: 'Payment could not be initiated.',
      demoEnabled: 'Demo mode enabled',
      demoDisabled: 'Demo mode disabled',
      loginSuccess: 'Signed in successfully',
      dashboardLoadError: 'Failed to load the dashboard. Please try again.',
    },
  },
  fr: {
    // General
    appName: (import.meta as any).env.VITE_APP_NAME,
    dashboard: 'Tableau de Bord',
    departments: 'Départements',
    classes: 'Filières',
    teachers: 'Enseignants',
    users: 'Utilisateurs',
    courses: 'UE (Cours)',
    courseClassCode: 'Code de la Classe',
    rooms: 'Salles',
    timetable: 'Emploi du Temps',
    timetables: 'Emplois du Temps',
    profile: 'Mon Profil',
    settings: 'Paramètres',
    search: 'Rechercher',
    add: 'Ajouter',
    edit: 'Modifier',
    delete: 'Supprimer',
    save: 'Enregistrer',
    cancel: 'Annuler',
    actions: 'Actions',
    unknown: 'Inconnu',
    logout: 'Déconnexion',
    retry: 'Réessayer',
    loadError: 'Impossible de charger les données. Veuillez réessayer.',
    noResults: 'Aucun résultat trouvé',
    export: 'Exporter',
    exportPDF: 'Exporter PDF',
    exportExcel: 'Exporter Excel',
    confirmDelete: 'Confirmer la suppression',
    confirmDeleteShift: 'Êtes-vous sûr de vouloir supprimer ce créneau ?',
    confirmDeleteDepartment:
      'Êtes-vous sûr de vouloir supprimer ce département ? Toutes les filières et tous les horaires associés pourraient être affectés.',
    confirmDeleteClass:
      'Êtes-vous sûr de vouloir supprimer cette Filière ? Tous les horaires associés pourraient être affectés.',
    confirmDeleteTeacher:
      'Êtes-vous sûr de vouloir supprimer cet enseignant ? Tous les horaires associés seront affectés.',
    deleteCourseMessage:
      'Êtes-vous sûr de vouloir supprimer cette UE ? Cela libérera le créneau horaire et la salle.',

    // Login
    welcomeBack: 'Bon retour',
    loginSubtitle: 'Connectez-vous pour accéder à votre tableau de bord',
    email: 'Adresse Email',
    password: 'Mot de passe',
    signIn: 'Se Connecter',
    loginAsAdmin: 'Admin',
    loginAsHod: 'Chef de Dépt.',
    adminRole: 'Administrateur',
    hodRole: 'Chef de Département',

    // Mode démo
    demoMode: 'Mode Démo',
    demoModeDescription: 'Contrôle la connexion démo sans mot de passe pour chaque rôle.',
    demoModeTitle: 'Accès démo',
    enableDemoMode: 'Activer le mode démo',
    demoModeHint:
      "Lorsqu'il est activé, les utilisateurs peuvent se connecter sans mot de passe via les comptes ci-dessous.",
    demoAccounts: 'Comptes démo',
    demoAccountsDescription: 'Un compte par rôle est proposé sur la page de connexion.',
    demoAccountsEmpty: 'Aucun compte démo disponible.',

    // Billing / SMS / Admin
    billing: 'Facturation',
    sms: 'SMS',
    adminConsole: 'Console admin',

    // Profile
    profileDetails: 'Détails du Profil',
    role: 'Rôle',
    managedDept: 'Département Géré',
    accountSettings: 'Paramètres du Compte',
    personalInfo: 'Informations Personnelles',

    // Settings
    managementRules: 'Règles de Gestion',
    generalSettings: 'Paramètres Généraux',
    apiKeys: 'Clé API',
    rulesDescription:
      'Définissez les contraintes et limites pour la planification et la charge de travail.',
    constraintSettings: 'Contraintes de Conflit',
    constraintDescription:
      'Activez les vérifications automatiques pour éviter les conflits de planning.',
    maxWeeklyHours: 'Heures Max par Enseignant (Hebdo)',
    maxConsecutiveHours: 'Heures Consécutives Max',
    maxDailyHoursTeacher: 'Heures Max par Enseignant (Jour)',
    maxDailyHoursClass: 'Heures Max par Filière (Jour)',
    settingsSaved: 'Paramètres enregistrés avec succès.',
    enableRoomConflict: 'Éviter les doubles réservations de salle',
    enableTeacherConflict: "Éviter les conflits d'enseignants",
    enableGroupConflict: 'Éviter les conflits de filières',
    smsNexah: 'API SMS Nexah',
    senderId: 'Sender ID',
    smsBalance: 'Solde SMS',
    apiKey: 'Clé API',

    // Conflicts
    conflictError: 'Conflit de Planification',
    conflictRoomMsg: 'La salle sélectionnée est déjà occupée à cette heure.',
    conflictTeacherMsg: "L'enseignant sélectionné a déjà cours à cette heure.",
    conflictGroupMsg: 'La filière sélectionnée a déjà une UE à cette heure.',
    shiftMaxDuration: "La durée maximale d'un créneau est de 4 heures",
    shiftLunchBreak: 'Aucun créneau entre 12h00 et 13h00',
    shiftInvalidMinutes: 'Les minutes doivent être à 00',

    // Dashboard
    totalTeachers: 'Total Enseignants',
    activeCourses: 'UEs Actives',
    conflictsDetected: 'Conflits Détectés',
    aiInsights: 'Analyses IA',
    analyzing: 'Analyse en cours...',
    generateReport: 'Générer Rapport',
    deptDistribution: 'Répartition Départements',
    coursesPerDept: 'UEs par Département',
    smartAnalysis: 'Analyse Intelligente Gemini',
    execSummary: 'Résumé Exécutif',
    suggestedOptimizations: 'Optimisations Suggérées',

    // Teachers
    addTeacher: 'Ajouter Enseignant',
    editTeacher: 'Modifier Enseignant',
    newTeacher: 'Nouvel Enseignant',
    searchTeachers: 'Rechercher enseignants...',
    fullName: 'Nom Complet',
    schoolCode: "Code de l'école",
    schoolCodeHelp: "Demandez-le à l'administration de votre établissement.",
    schoolCodeLabel: "Code de l'école pour les inscriptions",
    schoolCodeShare:
      'Communiquez-le à votre personnel et à vos étudiants : ils le saisissent en créant leur compte.',
    department: 'Département',
    colorTag: 'Étiquette Couleur',
    speciality: 'Spécialité',
    teacherDetails: "Détails de l'Enseignant",
    weeklyHours: 'Charge Hebdomadaire',
    assignedClasses: 'Filières Attribuées',
    totalSessions: 'Total Séances',
    teachingSchedule: 'Emploi du Temps',
    noClassesAssigned: 'Aucune UE attribuée pour le moment.',
    phoneNumber: 'Numéro de Téléphone',
    address: 'Adresse',
    bio: 'Biographie / Brève Présentation',
    aboutTeacher: 'À Propos',

    // Users
    addUser: 'Ajouter Utilisateur',
    createAccount: 'Créer un compte',
    noAccount: 'Pas encore de compte ?',
    haveAccount: 'Vous avez déjà un compte ?',
    confirmPassword: 'Confirmer le mot de passe',
    requestedRole: 'Rôle demandé',
    selectRequestedRole: 'Sélectionner un rôle...',
    roleProfesseur: 'Enseignant',
    roleEtudiant: 'Étudiant',
    rolePersonnel: 'Personnel administratif',
    roleResponsable: 'Responsable de département',
    registering: 'Création du compte...',
    accountPending: 'Compte créé. Un administrateur doit le valider avant connexion.',
    pendingApprovalsEmpty: 'Aucun compte en attente.',
    requested: 'Rôle demandé',
    rejectAccount: 'Rejeter',
    deactivateUser: 'Suspendre',
    reactivateUser: 'Réactiver',
    deactivated: 'Suspendu',
    accountPendingLogin: 'Votre compte est en attente de validation par un administrateur.',
    editUser: 'Modifier Utilisateur',
    newUser: 'Nouvel Utilisateur',
    searchUsers: 'Rechercher utilisateurs...',
    selectRole: 'Sélectionner Rôle',
    selectDept: 'Sélectionner Département',

    // Departments
    addDepartment: 'Ajouter Département',
    editDepartment: 'Modifier Département',
    newDepartment: 'Nouveau Département',
    searchDepartments: 'Rechercher départements...',
    deptName: 'Nom du Département',
    deptCode: 'Code Département',
    headOfDept: 'Chef de Département',
    selectTeacher: 'Sélectionner un enseignant...',

    // Classes
    addClass: 'Ajouter Filière',
    editClass: 'Modifier Filière',
    newClass: 'Nouvelle Filière',
    searchClasses: 'Rechercher Filières...',
    classDisplayName: 'Nom de la Filière',
    classCode: 'Code Filière (ex: GL1)',
    major: 'Spécialité',
    level: 'Niveau',
    numStudents: "Nombre d'Étudiants",
    students: 'Étudiants',

    // Courses -> UEs
    addCourse: 'Ajouter UE',
    editCourse: 'Modifier UE',
    newCourse: 'Nouvelle UE',
    searchCourses: 'Rechercher UE...',
    courseName: 'Intitulé UE',
    courseCode: 'Code UE',
    courseSubject: 'Sujet UE',
    selectClass: 'Sélectionner une Filière',
    schedule: 'Horaire',
    day: 'Jour',
    timeSlot: 'Créneau',

    // Rooms
    addRoom: 'Ajouter Salle',
    editRoom: 'Modifier Salle',
    newRoom: 'Nouvelle Salle',
    searchRooms: 'Rechercher salles...',
    roomName: 'Nom de la Salle',
    capacity: 'Capacité',
    type: 'Type',
    building: 'Bâtiment / Lieu',
    selectRoom: 'Sélectionner une salle',

    // Timetable Periods
    history: 'Historique',
    createPeriod: 'Créer Emploi du Temps',
    newPeriod: 'Nouveau Emploi du Temps',
    periodName: 'Nom de la Période',
    description: 'Description',
    startDate: 'Date de Début',
    endDate: 'Date de Fin',
    activePeriod: 'Période Active',
    viewTimetable: "Voir l'emploi du temps",
    selectPeriod: 'Sélectionner une période',
    periodCreated: 'Période créée avec succès.',
    noPeriods: 'Aucune période créée pour le moment.',

    // Timetable
    activeSchedule: 'Emploi du Temps Actif',
    academicYear: 'Année Académique',
    allDepts: 'Tous Départements',
    allMajors: 'Toutes Spécialités',
    allClasses: 'Toutes Filières',
    addSchedule: 'Planifier un cours',
    timeDay: 'Heure / Jour',
    viewStandard: 'Vue Standard',
    viewGlobal: 'Vue Globale (Filières)',
    shifts: 'Créneaux',
    generate: 'Générer',
    detectConflicts: 'Détecter les conflits',
    optimize: 'Optimiser',
    dailyHours: 'Heures par jour',
    noConflicts: 'Aucun conflit détecté',

    // Days & Times
    Morning_1: '08:00 - 10:00',
    Morning_2: '10:15 - 12:15',
    Lunch: '12:15 - 13:15',
    Afternoon_1: '13:15 - 15:15',
    Afternoon_2: '15:30 - 17:30',

    // Dashboard API
    alerts: 'Alertes',
    critical: 'Critique',
    warnings: 'Avertissements',
    viewAllAlerts: 'Voir toutes les alertes',
    noAlerts: 'Aucune alerte',
    recentActivity: 'Activité Récente',
    noRecentActivity: 'Aucune activité récente',
    daysAgo: 'j',
    hoursAgo: 'h',
    minutesAgo: 'm',
    justNow: "À l'instant",
    last24h: 'Dernières 24h',
    last7d: 'Derniers 7 jours',
    last30d: 'Derniers 30 jours',
    refresh: 'Rafraîchir',
    total: 'Total',
    utilization: 'Utilisation',
    activeNow: 'Actif maintenant',
    occupiedRooms: 'Salles occupées',
    pendingBlockings: 'Blocages en attente',
    requests: 'demandes',
    newUsers: 'Nouveaux utilisateurs',
    thisPeriod: 'cette période',
    failedToLoadDashboard: 'Impossible de charger les données',

    // Students
    addStudent: 'Ajouter Étudiant',
    editStudent: 'Modifier Étudiant',
    newStudent: 'Nouvel Étudiant',
    searchStudents: 'Rechercher étudiants...',
    firstName: 'Prénom',
    lastName: 'Nom',
    matricule: 'Matricule',
    gender: 'Genre',
    male: 'Masculin',
    female: 'Féminin',
    other: 'Autre',
    class: 'Classe',
    targetClass: 'Classe cible',
    status: 'Statut',
    active: 'Actif',
    inactive: 'Inactif',
    noStudentsFound: 'Aucun étudiant trouvé',
    moveStudentToClass: "Déplacer l'étudiant vers une classe",
    movingStudent: "Déplacement de l'étudiant",
    move: 'Déplacer',

    // Blockings
    addBlocking: 'Ajouter Blocage',
    editBlocking: 'Modifier Blocage',
    newBlocking: 'Nouveau Blocage',
    searchBlockings: 'Rechercher blocages...',
    blockingType: 'Type de Blocage',
    maintenance: 'Maintenance',
    event: 'Événement',
    holiday: 'Vacances',
    absence: 'Absence',
    vacation: 'Congé',
    training: 'Formation',
    medical: 'Médical',
    reason: 'Raison',
    startDateTime: 'Date/Heure de début',
    endDateTime: 'Date/Heure de fin',
    isRecurring: 'Récurrent',
    noBlockingsFound: 'Aucun blocage trouvé',
    allRooms: 'Toutes les salles',
    allTeachers: 'Tous les enseignants',
    allStatuses: 'Tous les statuts',
    pending: 'En attente',
    approved: 'Approuvé',
    rejected: 'Rejeté',
    approve: 'Approuver',
    reject: 'Rejeter',
    submit: 'Soumettre',
    rejectionReason: 'Raison du rejet',
    optional: 'Optionnel',
    rejectingBlockingFor: 'Rejet du blocage pour',
    pendingApprovals: 'Approbations en attente',
    more: 'plus',

    // RBAC
    rolesAndPermissions: 'Rôles et Permissions',
    manageRolesDescription: 'Gérez les rôles et leurs permissions associées',
    addRole: 'Ajouter Rôle',
    editRole: 'Modifier Rôle',
    newRole: 'Nouveau Rôle',
    roleName: 'Nom du Rôle',
    guard: 'Garde',
    system: 'Système',
    permissions: 'Permissions',
    noRolesFound: 'Aucun rôle trouvé',
    managePermissions: 'Gérer les Permissions',
    savePermissions: 'Enregistrer les Permissions',
    create: 'Créer',

    // Dashboard additional
    lastUpdate: 'Dernière mise à jour',
    occupied: 'occupée(s)',
    planningStats: 'Statistiques Planning',
    completed: 'Terminées',
    ongoing: 'En cours',
    canceled: 'Annulées',

    maxWeeklyHoursHint: "Charge maximale d'enseignement par enseignant et par semaine.",
    maxConsecutiveHoursHint: 'Limite de sessions consécutives sans pause.',
    generalSettingsPlaceholder: "Les paramètres généraux de l'application apparaîtront ici.",
    apiKeyPlaceholder: 'Saisissez votre clé API',
    maxChars: '11 caractères maximum',

    room: 'Salle',
    course: 'Cours',
    teacher: 'Enseignant',

    errors: {
      generic: 'Une erreur est survenue. Veuillez réessayer.',
      login: 'Erreur de connexion',
      loginRetry: 'Erreur de connexion. Veuillez réessayer.',
    },

    passwordReset: {
      forgotLink: 'Mot de passe oublié ?',
      forgotTitle: 'Mot de passe oublié ?',
      forgotSubtitle:
        'Saisissez l’email de votre compte : nous vous envoyons un lien pour choisir un nouveau mot de passe.',
      sendLink: 'Envoyer le lien',
      sending: 'Envoi…',
      sentHint:
        'Consultez votre boîte de réception (et les indésirables). Le lien expire dans 60 minutes.',
      resetTitle: 'Choisissez un nouveau mot de passe',
      resetSubtitle: 'Au moins 8 caractères.',
      newPassword: 'Nouveau mot de passe',
      submit: 'Enregistrer le nouveau mot de passe',
      saving: 'Enregistrement…',
      invalidLink: 'Ce lien est incomplet. Demandez-en un nouveau.',
      requestNew: 'Demander un nouveau lien',
      backToLogin: 'Retour à la connexion',
      passwordTooShort: 'Le mot de passe doit contenir au moins 8 caractères',
      passwordsMismatch: 'Les mots de passe ne correspondent pas',
      emailInvalid: "Format d'email invalide",
    },

    signup: {
      cta: 'Inscrire mon école',
      ctaHint: 'Votre école n’a pas encore de compte ?',
      title: 'Créez l’espace de votre école',
      subtitle:
        'Prêt en 2 minutes. Commencez tout de suite, payez par mobile money quand vous êtes prêt.',
      schoolName: 'Nom de l’établissement',
      adminName: 'Votre nom complet',
      adminEmail: 'Votre email professionnel',
      phone: 'Numéro mobile money',
      phoneHint: 'Sert au paiement de votre abonnement (MTN / Orange).',
      choosePlan: 'Choisissez votre formule',
      monthly: 'Mensuel',
      annual: 'Annuel',
      perMonth: '/ mois',
      perYear: '/ an',
      featuresIncluded: 'fonctionnalités incluses',
      trialOnly: 'Essai gratuit',
      trialHint: 'Commencez avec l’essentiel, choisissez une formule plus tard.',
      submit: 'Créer l’espace de mon école',
      submitWithPlan: 'Créer mon espace et payer',
      submitting: 'Création de votre espace…',
      haveAccount: 'Déjà inscrit ?',
      success: 'Bienvenue ! L’espace de votre école est prêt.',
      step1: 'Votre école',
      step2: 'Votre formule',
      step3: 'Paiement',
    },

    toast: {
      created: '{label} créé(e) avec succès',
      updated: '{label} mis(e) à jour avec succès',
      deleted: '{label} supprimé(e) avec succès',
      roomBlockingCreated: 'Blocage de salle créé avec succès',
      roomBlockingUpdated: 'Blocage de salle mis à jour avec succès',
      roomBlockingDeleted: 'Blocage de salle supprimé avec succès',
      teacherBlockingCreated: "Blocage d'enseignant créé avec succès",
      teacherBlockingUpdated: "Blocage d'enseignant mis à jour avec succès",
      teacherBlockingDeleted: "Blocage d'enseignant supprimé avec succès",
      teacherBlockingApproved: "Blocage d'enseignant approuvé avec succès",
      teacherBlockingRejected: "Blocage d'enseignant rejeté",
      planningCreated: 'Planning créé avec succès',
      planningUpdated: 'Planning mis à jour avec succès',
      planningDeleted: 'Planning supprimé avec succès',
      shiftsGenerated: '{count} cours générés.',
      timetableOptimized: 'Emploi du temps optimisé.',
      shiftCreated: 'Cours planifié créé avec succès',
      shiftUpdated: 'Cours planifié mis à jour avec succès',
      shiftDeleted: 'Cours planifié supprimé avec succès',
      settingsUpdated: 'Paramètres mis à jour avec succès',
      smsConfigSaved: 'Configuration SMS enregistrée.',
      smsTestSent: 'SMS de test envoyé.',
      smsSent: 'SMS envoyé.',
      smsSendFailed: "Échec de l'envoi SMS.",
      studentCreated: 'Étudiant créé avec succès',
      studentUpdated: 'Étudiant mis à jour avec succès',
      studentDeleted: 'Étudiant supprimé avec succès',
      userCreated: 'Utilisateur créé avec succès',
      userUpdated: 'Utilisateur mis à jour avec succès',
      userDeleted: 'Utilisateur supprimé avec succès',
      userApproved: 'Compte validé avec succès',
      userRejected: 'Demande de compte rejetée',
      userDeactivated: 'Compte suspendu : sessions révoquées',
      tenantCreated: 'Tenant créé.',
      packSaved: 'Pack enregistré.',
      packDeleted: 'Pack supprimé.',
      gatewayConfigured: 'Passerelle PayMe configurée.',
      tenantSuspended: 'Tenant suspendu',
      tenantReactivated: 'Tenant réactivé',
      paymentInitiated: 'Paiement initié. Validez la transaction sur votre téléphone.',
      paymentConfirmed: 'Paiement confirmé : votre formule est active.',
      paymentCancelled: 'Demande de paiement annulée.',
      paymentInitFailed: "Le paiement n'a pas pu être initié.",
      demoEnabled: 'Mode démo activé',
      demoDisabled: 'Mode démo désactivé',
      loginSuccess: 'Connexion réussie',
      dashboardLoadError: 'Impossible de charger le tableau de bord. Veuillez réessayer.',
    },
  },
};

/**
 * Traduction hors contexte React (loaders de routes, etc.) : lit la langue
 * persistée et résout la même clé que `useTranslation().t`.
 */
export function translate(key: string, params?: Record<string, string | number>): string {
  const language = getStoredLanguage();
  const keys = key.split('.');

  const lookup = (dict: any): string | undefined => {
    let value: any = dict;
    for (const k of keys) {
      if (value && typeof value === 'object' && value[k] !== undefined) {
        value = value[k];
      } else {
        return undefined;
      }
    }
    return typeof value === 'string' ? value : undefined;
  };

  const interpolate = (text: string): string =>
    params ? text.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? `{${k}}`)) : text;

  const value = lookup(translations[language]);
  if (value !== undefined) return interpolate(value);

  if (language !== 'en') {
    const enValue = lookup(translations.en);
    if (enValue !== undefined) return interpolate(enValue);
  }

  return key;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getStoredLanguage);

  const setLanguage = (lang: Language): void => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string, params?: Record<string, string | number>): string => {
    const keys = key.split('.');

    const lookup = (dict: any): string | undefined => {
      let value: any = dict;
      for (const k of keys) {
        if (value && typeof value === 'object' && value[k] !== undefined) {
          value = value[k];
        } else {
          return undefined;
        }
      }
      return typeof value === 'string' ? value : undefined;
    };

    const interpolate = (text: string): string =>
      params ? text.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? `{${k}}`)) : text;

    const value = lookup(translations[language]);
    if (value !== undefined) return interpolate(value);

    if (language !== 'en') {
      const enValue = lookup(translations.en);
      if (enValue !== undefined) return interpolate(enValue);
    }

    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
