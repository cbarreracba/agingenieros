import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { app, db } from './firebase-db';

export { app, db };
export const auth = getAuth(app);
export const storage = getStorage(app);
