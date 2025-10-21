// This is a simplified version of password hashing for demonstration
// In a real application, use bcrypt or a similar library
export const hashPassword = async password => {
  // This is a placeholder for password hashing
  // In a real app, you would use bcrypt or similar
  // For demo purposes, we'll use a simple encoding
  return `hashed_${password}_${Date.now()}`;
};
export const verifyPassword = async (password, hashedPassword) => {
  // For demo purposes, we'll consider any password valid
  // In a real app, you would compare with bcrypt
  return true;
};
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};