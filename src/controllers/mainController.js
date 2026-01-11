const posts = [
    { id: 1, author: 'GamerX88', content: 'Ktoś grał w nowego Wiedźmina?' },
    { id: 2, author: 'PixelQueen', content: 'Świetna gra, uwielbiam questy poboczne.' },
    { id: 3, author: 'RetroManiak', content: 'Stare części miały lepszą fabułę.' }
];

function showHome(req, res) {
    const currentTheme = req.cookies.theme || 'light';

    const likedPosts = req.session.likedPosts || [];

    res.render('index', {
        posts: posts,
        user: req.session.user,
        theme: currentTheme,
        likedPosts: likedPosts
    });
}

function showLikes(req, res) {
    const currentTheme = req.cookies.theme || 'light';
    const likedIds = req.session.likedPosts || [];

    const myLikes = posts.filter(post => likedIds.includes(post.id));

    res.render('likes', {
        posts: myLikes,
        theme: currentTheme
    });
}

function toggleLike(req, res) {
    const postId = parseInt(req.body.postId);

    if (!req.session.likedPosts) {
        req.session.likedPosts = [];
    }

    const index = req.session.likedPosts.indexOf(postId);

    if (index === -1) {
        req.session.likedPosts.push(postId);
    } else {
        req.session.likedPosts.splice(index, 1);
    }

    res.redirect('/'); 
}

function toggleTheme(req, res) {
    const currentTheme = req.cookies.theme || 'light';
    let newTheme = (currentTheme === 'light') ? 'dark' : 'light';

    res.cookie('theme', newTheme);
    
    res.redirect('/');
}

module.exports = { showHome, showLikes, toggleLike, toggleTheme };