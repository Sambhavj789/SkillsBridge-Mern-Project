async function register(req, res) {}
async function login(req, res) {}
async function logout(req, res) {}
async function getMe(req, res) {
  res.send("Running");
}

export { register, login, logout, getMe };
