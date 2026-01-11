function showLogin(req, res) {
    const theme = req.cookies.theme || 'light';
    res.render('login', { error: null, theme: theme });
}

function login(req, res) {
    const { username, password } = req.body;

    if (username === 'admin' && password === 'admin') {
        req.session.user = username;
        res.redirect('/');
    } else {
        const theme = req.cookies.theme || 'light';
        res.render('login', { error: 'Nieprawidłowe dane!', theme: theme });
    }
}

function logout(req, res) {
    req.session.destroy();
    res.redirect('/');
}

module.exports = { showLogin, login, logout };