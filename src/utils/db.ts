import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

export interface Student {
  id: number;
  name: string;
  photo: string;
  class: string;
  section: string;
  schoolName: string;
  gender: 'Male' | 'Female';
  dob: string;
  bloodGroup: string;
  fatherName: string;
  motherName: string;
  parentContact: string;
  emergencyContact: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
  latitude: number;
  longitude: number;
  locationLabel: string;
  created_at: string;
}

export interface User {
  id: number;
  username: string;
  phone: string;
  password: string;
}

let db: SQLiteDatabase | null = null;

export const getDB = async (): Promise<SQLiteDatabase> => {
  if (db) return db;
  db = await SQLite.openDatabase({ name: 'student_app.db', location: 'default' });
  await initDB(db);
  return db;
};

const initDB = async (database: SQLiteDatabase): Promise<void> => {
  await database.executeSql(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      phone TEXT DEFAULT '',
      password TEXT NOT NULL
    );
  `);
  await database.executeSql(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      photo TEXT NOT NULL,
      class TEXT DEFAULT '',
      section TEXT DEFAULT '',
      schoolName TEXT DEFAULT '',
      gender TEXT DEFAULT 'Male',
      dob TEXT DEFAULT '',
      bloodGroup TEXT DEFAULT '',
      fatherName TEXT DEFAULT '',
      motherName TEXT DEFAULT '',
      parentContact TEXT DEFAULT '',
      emergencyContact TEXT DEFAULT '',
      address1 TEXT DEFAULT '',
      address2 TEXT DEFAULT '',
      city TEXT DEFAULT '',
      state TEXT DEFAULT '',
      zip TEXT DEFAULT '',
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      locationLabel TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
};

// ── Users ──────────────────────────────────────────────────────────────────
export const createUser = async (
  username: string,
  phone: string,
  password: string,
): Promise<void> => {
  const database = await getDB();
  await database.executeSql(
    'INSERT INTO users (username, phone, password) VALUES (?, ?, ?);',
    [username, phone, password],
  );
};

export const findUser = async (
  username: string,
  password: string,
): Promise<User | null> => {
  const database = await getDB();
  const [result] = await database.executeSql(
    'SELECT * FROM users WHERE username = ? AND password = ?;',
    [username, password],
  );
  return result.rows.length > 0 ? (result.rows.item(0) as User) : null;
};

export const userExists = async (username: string): Promise<boolean> => {
  const database = await getDB();
  const [result] = await database.executeSql(
    'SELECT id FROM users WHERE username = ?;',
    [username],
  );
  return result.rows.length > 0;
};

// ── Students ───────────────────────────────────────────────────────────────
export const insertStudent = async (
  student: Omit<Student, 'id' | 'created_at'>,
): Promise<number> => {
  const database = await getDB();
  const [result] = await database.executeSql(
    `INSERT INTO students
      (name, photo, class, section, schoolName, gender, dob, bloodGroup,
       fatherName, motherName, parentContact, emergencyContact,
       address1, address2, city, state, zip, latitude, longitude, locationLabel)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?);`,
    [
      student.name, student.photo, student.class, student.section,
      student.schoolName, student.gender, student.dob, student.bloodGroup,
      student.fatherName, student.motherName, student.parentContact,
      student.emergencyContact, student.address1, student.address2,
      student.city, student.state, student.zip,
      student.latitude, student.longitude, student.locationLabel,
    ],
  );
  return result.insertId;
};

export const getAllStudents = async (): Promise<Student[]> => {
  const database = await getDB();
  const [result] = await database.executeSql(
    'SELECT * FROM students ORDER BY created_at DESC;',
  );
  const students: Student[] = [];
  for (let i = 0; i < result.rows.length; i++) {
    students.push(result.rows.item(i) as Student);
  }
  return students;
};

export const getStudentById = async (id: number): Promise<Student | null> => {
  const database = await getDB();
  const [result] = await database.executeSql(
    'SELECT * FROM students WHERE id = ?;',
    [id],
  );
  return result.rows.length > 0 ? (result.rows.item(0) as Student) : null;
};

export const deleteStudent = async (id: number): Promise<void> => {
  const database = await getDB();
  await database.executeSql('DELETE FROM students WHERE id = ?;', [id]);
};
