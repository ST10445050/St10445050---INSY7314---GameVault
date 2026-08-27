/*
 * Temporary in-memory user storage.
 *
 * Users are added only through registration. Passwords are never stored in
 * plain text; authController stores a bcrypt password hash instead.
 * The array resets whenever the server restarts.
 */
const users = [];

module.exports = users;
