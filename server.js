const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

// تنظیمات پیش‌فرض
let settings = {
    siteTitle: 'سایت تستی من',
    backgroundColor: '#f0f0f0',
    textColor: '#333333',
    fontSize: '16px',
    welcomeMessage: 'به سایت تستی خوش آمدید!',
    showHeader: true,
    showFooter: true,
    language: 'fa'
};

// مسیرهای اصلی
app.get('/', (req, res) => {
    res.render('index', { settings });
});

app.get('/admin', (req, res) => {
    res.render('admin', { settings });
});

// API برای دریافت تنظیمات
app.get('/api/settings', (req, res) => {
    res.json(settings);
});

// API برای به‌روزرسانی تنظیمات
app.post('/api/settings', (req, res) => {
    settings = { ...settings, ...req.body };
    res.json({ success: true, settings });
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on port ${port}`);
    console.log(`Local: http://localhost:${port}`);
    console.log(`Admin: http://localhost:${port}/admin`);
});
